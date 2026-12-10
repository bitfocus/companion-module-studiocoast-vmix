import { InstanceStatus, TCPHelper as tcp, createModuleLogger } from '@companion-module/base'
import type VMixInstance from './index.js'

interface XMLMessageBuffer {
  data: Buffer
  dataLength: number | null
}

interface TCPSockets {
  activator: tcp | null
  functions: tcp | null
  xml: tcp | null
}

const log = createModuleLogger('TCP')

export class TCP {
  private readonly instance: VMixInstance

  private messageBuffer: XMLMessageBuffer = {
    data: Buffer.alloc(0),
    dataLength: null,
  }

  private pingInterval: ReturnType<typeof setInterval> | null = null
  private pollAPI: ReturnType<typeof setInterval> | null = null
  private pollReplayAPI: ReturnType<typeof setInterval> | null = null
  private pollInterval = 250
  private sizeWarning = false
  private sockets: TCPSockets = {
    activator: null,
    functions: null,
    xml: null,
  }
  private tcpHost: string
  private tcpPort: number

  constructor(instance: VMixInstance) {
    this.instance = instance
    this.pollInterval = instance.config.apiPollInterval
    this.tcpHost = instance.config.host
    this.tcpPort = instance.config.tcpPort
  }

  /**
   * @description Close connection on instance disable/removal
   */
  public readonly destroy = (): void => {
    if (this.pollAPI !== null) {
      clearInterval(this.pollAPI)
    }

    if (this.pingInterval !== null) {
      clearInterval(this.pingInterval)
    }

    if (this.sockets.activator) {
      this.sockets.activator.destroy()
    }

    if (this.sockets.functions) {
      this.sockets.functions.destroy()
    }

    if (this.sockets.xml) {
      this.sockets.xml.destroy()
    }

    this.instance.connected = false
    this.instance.updateStatus(InstanceStatus.Disconnected)
  }

  /**
   * @description Create a TCP connection to vMix and start API polling
   */
  public readonly init = (): void => {
    this.tcpHost = this.instance.config.host
    this.tcpPort = this.instance.config.tcpPort

    if (this.tcpHost === undefined || this.tcpPort === undefined) {
      return log.warn(`Unable to connect to vMix, please configure a host and port in the instance configuration`)
    }

    // The functions socket is primary and controls the module status and startup of activator and xml sockets
    log.debug(`Starting connection to ${this.tcpHost}:${this.tcpPort}`)
    this.sockets.functions = new tcp(this.tcpHost, this.tcpPort)

    this.sockets.functions.on('status_change', (status, message) => {
      log.debug(`Function socket - Status: ${status}${message ? ' - Message: ' + message : ''}`)

      if (status === 'ok') {
        this.instance.connected = true
        this.instance.updateStatus(InstanceStatus.Ok)
        this.instance.variables?.updateVariables()
      } else if (status === 'connecting') {
        this.instance.connected = false
        this.instance.updateStatus(InstanceStatus.Connecting)
      } else if (status === 'disconnected') {
        this.instance.connected = false
        this.instance.updateStatus(InstanceStatus.Disconnected, 'TCP Socket Disconnected')
      } else if (status === 'unknown_error') {
        this.instance.connected = false
        this.instance.updateStatus(InstanceStatus.UnknownError, 'TCP Socket Unknown Error')
      }

      this.instance.variables?.updateVariables()
    })

    this.sockets.functions.on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'ECONNREFUSED') {
        this.instance.updateStatus(InstanceStatus.ConnectionFailure, err.message)
      } else {
        this.instance.updateStatus(InstanceStatus.UnknownError, err.message)
      }

      log[this.instance.config.connectionErrorLog ? 'error' : 'debug']('Function Socket err: ' + err.message)
    })

    this.sockets.functions.on('connect', () => {
      log.debug('Connected Function Socket')

      if (this.sockets.activator) {
        this.sockets.activator.destroy()
      }

      if (this.sockets.xml) {
        this.sockets.xml.destroy()
      }

      this.sockets.activator = new tcp(this.tcpHost, this.tcpPort)
      this.sockets.xml = new tcp(this.tcpHost, this.tcpPort)

      this.initActivators()
      this.initXML()
    })

    this.sockets.functions.on('data', (data: Buffer) => {
      const message = data.toString().split(/\r?\n/)

      if (message.includes('PING OK PONG')) {
        return
      }

      log.debug(`Command Response: ${message}`)
    })

    if (this.pingInterval === null) {
      this.pingInterval = setInterval(() => {
        if (this.sockets.activator?.isConnected) this.sockets.activator?.sendAsync('PING\r\n')
        if (this.sockets.functions?.isConnected) this.sockets.functions?.sendAsync('PING\r\n')
      }, 3000)
    }
  }

  /**
   * @description Create connection and Listeners for Activator socket
   */
  private readonly initActivators = (): void => {
    this.sockets.activator?.on('error', (err: Error) => {
      log.debug('ACT Socket err: ' + err.message)
    })

    this.sockets.activator?.on('connect', () => {
      log.debug('Connected Activator Socket')

      this.sockets.activator?.sendAsync('SUBSCRIBE ACTS\r\n').catch((err) => {
        log.debug(err.message)
      })
    })

    this.sockets.activator?.on('status_change', (status, message) => {
      log.debug(`Activator socket - Status: ${status}${message ? ' - Message: ' + message : ''}`)
    })

    this.sockets.activator?.on('data', (data: Buffer) => {
      const messages = data.toString().split(/\r?\n/)

      messages.forEach((message) => {
        if (message.startsWith('VERSION') || message.startsWith('SUBSCRIBE OK') || message === 'PING OK PONG' || message === '') {
          return
        } else if (message.startsWith('ACTS OK')) {
          if (this.instance.activators) this.instance.activators.parse(message.substr(8).trim())
        } else {
          log.debug(`Unknown activator message: ${message}`)
        }
      })
    })
  }

  /**
   * @description Request initial Activator data
   */
  public readonly initActivatorData = (): void => {
    const initialRequests = [
      'ACTS BusASolo\r\n',
      'ACTS BusBSolo\r\n',
      'ACTS BusCSolo\r\n',
      'ACTS BusDSolo\r\n',
      'ACTS BusESolo\r\n',
      'ACTS BusFSolo\r\n',
      'ACTS BusGSolo\r\n',
      'ACTS ReplayQuadMode\r\n',
    ]

    this.sockets.activator?.sendAsync(initialRequests.join('')).catch((err) => {
      log.debug(err.message)
    })
  }

  /**
   * @description Create Listeners for XML and Command socket
   */
  private readonly initXML = (): void => {
    this.sockets.xml?.on('error', (err: Error) => {
      log.debug('XML Socket err: ' + err.message)
    })

    this.sockets.xml?.on('connect', () => {
      log.debug('Connected XML Socket')
      this.initXMLPolling()
    })

    this.sockets.xml?.on('status_change', (status, message) => {
      log.debug(`XML socket - Status: ${status}${message ? ' - Message: ' + message : ''}`)
    })

    this.sockets.xml?.on('data', (data: Buffer) => {
      // Ignore version message on connection establishment
      if (data.toString().startsWith('VERSION')) {
        return
      }

      this.messageBuffer.data = Buffer.concat([this.messageBuffer.data, data])

      while (this.messageBuffer.data.length > 0) {
        if (this.messageBuffer.dataLength === null) {
          const headerEnd = this.messageBuffer.data.indexOf('\n')

          if (headerEnd === -1) return

          const header = this.messageBuffer.data.subarray(0, headerEnd).toString().trim()

          const match = header.match(/^(XML|REPLAYEVENTSXML)\s+(\d+)$/)

          if (!match) {
            log.debug(`Unknown TCP message header: ${header}`)
            this.messageBuffer.data = this.messageBuffer.data.subarray(headerEnd + 1)
            continue
          }

          this.messageBuffer.dataLength = parseInt(match[2], 10)

          this.messageBuffer.data = this.messageBuffer.data.subarray(headerEnd + 1)

          if (!this.sizeWarning && this.messageBuffer.dataLength > 131072) {
            this.sizeWarning = true
            log.warn('Large vMix XML data size!')
          }
        }

        // Wait until the complete message has arrived
        if (this.messageBuffer.data.length < this.messageBuffer.dataLength) {
          return
        }

        // Extract the complete XML message
        const message = this.messageBuffer.data.subarray(0, this.messageBuffer.dataLength).toString().trim()

        // Remove processed message from buffer
        this.messageBuffer.data = this.messageBuffer.data.subarray(this.messageBuffer.dataLength)

        this.messageBuffer.dataLength = null

        // Handle message types
        if (message.startsWith('<vmix>') || message.startsWith('<?xml')) {
          if (message.endsWith('</vmix>')) {
            this.instance.apiProcessing.response = Date.now()
            this.instance.data.update(message)
          }
        } else if (message.startsWith('<events>')) {
          if (message.endsWith('</events>')) {
            this.instance.data.updateReplayEvents(message)
          }
        } else {
          log.debug(`Unknown TCP message: ${message}`)
        }
      }
    })
  }

  /**
   * @description Start polling for API data and subscribe to activator changes
   */
  public readonly initXMLPolling = (): void => {
    if (this.pollAPI !== null) {
      clearInterval(this.pollAPI)
    }

    this.pollInterval = this.instance.config.apiPollInterval

    const pollAPI = () => {
      if (this.sockets.xml?.isConnected) {
        if (!this.instance.apiProcessing.hold) {
          this.instance.apiProcessing.hold = true
          this.instance.apiProcessing.request = new Date().getTime()

          this.sockets.xml?.sendAsync('XML\r\n').catch((err) => {
            log.debug(err.message)
          })
        } else {
          this.instance.apiProcessing.holdCount++
          if (this.instance.apiProcessing.holdCount === 3) {
            log.warn(`Polling and processing of the API is taking longer than polling interval. If this persists it is recommend to increase the API Polling Interval`)
          }
        }
      }
    }

    pollAPI()

    const pollReplayAPI = () => {
      const replayActive = this.instance.data.inputs.find((input) => input.type === 'Replay')

      if (replayActive) {
        this.sockets.xml?.sendAsync('REPLAYEVENTSXML\r\n').catch((err) => {
          log.debug(err.message)
        })
      }
    }

    // Check if API Polling is disabled
    if (this.instance.config.apiPollInterval != 0) {
      const pollingInterval = this.instance.config.apiPollInterval < 100 ? 100 : this.instance.config.apiPollInterval
      this.pollAPI = setInterval(pollAPI, pollingInterval)
    }

    if (this.instance.config.replayPollInterval) {
      const replayPollInterval = this.instance.config.replayPollInterval < 100 ? 100 : this.instance.config.replayPollInterval

      this.pollReplayAPI = setInterval(pollReplayAPI, replayPollInterval)
    }
  }

  /**
   * @param command function and any params
   * @description Check TCP connection status and format command to send to vMix
   */
  public readonly sendCommand = async (command: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (this.sockets.functions && this.sockets.functions.isConnected) {
        const message = `${command}\r\n`

        log.debug(`Sending command: ${message}`)

        this.sockets.functions
          .sendAsync(message)
          .then(() => resolve())
          .catch((err: Error) => reject(err))
      } else {
        resolve()
      }
    })
  }

  /**
   * @description Check for config changes and start new connections/polling if needed
   */
  public readonly update = (force: boolean = false): void => {
    const hostCheck = this.instance.config.host !== this.tcpHost || this.instance.config.tcpPort !== this.tcpPort
    const pollIntervalCheck = this.instance.config.apiPollInterval !== this.pollInterval

    if (hostCheck || force) {
      if (this.pollAPI !== null) {
        clearInterval(this.pollAPI)
      }

      if (this.pollReplayAPI !== null) {
        clearInterval(this.pollReplayAPI)
      }

      if (this.pingInterval !== null) {
        clearInterval(this.pingInterval)
        this.pingInterval = null
      }

      this.tcpHost = this.instance.config.host
      this.tcpPort = this.instance.config.tcpPort

      let ready = true

      // Protect against edge case of attempting to destroy a socket that's not in a state where it can be destroyed
      const destroySocket = (type: 'activator' | 'functions' | 'xml') => {
        const socket = this.sockets[type] as any
        if (socket) {
          socket.destroy()
        } else {
          if (socket !== null) {
            log.debug(`vMix socket error: Cannot update connections while they're initializing`)
            ready = false
          }
        }
      }

      if (this.sockets.activator) destroySocket('activator')
      if (this.sockets.functions) destroySocket('functions')
      if (this.sockets.xml) destroySocket('xml')
      if (ready) this.init()
    } else if (pollIntervalCheck) {
      this.initXMLPolling()
    }
  }

  public readonly updateActivatorData = (data: string): void => {
    let message = data
    if (!data.startsWith('ACTS')) message = 'ACTS ' + message
    if (!data.endsWith('\r\n')) message += '\r\n'

    this.sockets.activator?.sendAsync(message).catch((err) => {
      log.debug(err.message)
    })
  }
}
