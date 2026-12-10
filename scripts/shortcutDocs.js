import fs from 'fs'
import { functions } from '@distdev/vmix-utils'
import { getActions, vMixFunctions } from '../dist/actions/actions.js'

const moduleActions = getActions({})

let baseDoc = `# vMix Shortcut List


## Description

This is a list of vMix Shortcuts and the appropriate Companion Action that utilizes them. Whilst all vMix Shortcuts can be run manually through the \`Scripting - Run custom command\` Action,
the Actions designed for specific shortcuts can include validation, and more appropriately warn when there are issues, to help prevent sending malformed messages to vMix.


## Categories
[General](#General)  
[Audio](#Audio)  
[Transition](#Transition)  
[Output](#Output)  
[Title](#Title)  
[Input](#Input)  
[Overlay](#Overlay)  
[PlayList](#PlayList)  
[Scripting](#Scripting)  
[Replay](#Replay)  
[NDI](#NDI)  
[OMT](#OMT)  
[PTZ](#PTZ)  
[Preset](#Preset)  
[DataSources](#DataSources)  
[Browser](#Browser)`

const categories = [
  'General',
  'Audio',
  'Transition',
  'Output',
  'Title',
  'Input',
  'Overlay',
  'PlayList',
  'Scripting',
  'Replay',
  'NDI',
  'OMT',
  'PTZ',
  'Preset',
  'DataSources',
  'Browser',
]

const idToAction = {}

for (const action in vMixFunctions) {
  vMixFunctions[action].forEach((x) => {
    if (!idToAction[x]) idToAction[x] = action
  })
}

const missingActions = []

categories.forEach((category) => {
  const catFunctions = functions.filter((x) => x.category === category)

  baseDoc += `\n\n## ${category}\n| Shortcuts | Actions |\n| --- | --- |`

  catFunctions.forEach((x) => {
    let moduleActionID = idToAction[x.id]

    if (moduleActionID) {
      const moduleAction = moduleActions[moduleActionID]
      baseDoc += `\n| ${x.id} | ${moduleAction.name} |`
    } else {
      baseDoc += `\n| ${x.id} | N/A |`
      missingActions.push(x.id)
    }
  })

  baseDoc += `\n`
})

fs.writeFileSync('./docs/shortcut_list.md', baseDoc)

console.log(`${Object.keys(functions).length - missingActions.length} of ${Object.keys(functions).length} vMix shortcuts listed`)
if (missingActions.length > 0) console.log(`Missing Actions: ${missingActions.join(', ')}`)
