import type { CompanionActionDefinitions, CompanionActionSchema } from '@companion-module/base'
import type { ActionFunctionsList, SendBasicCommand } from './actions.js'
import { type EmptyOptions, options } from '../utils.js'
import type VMixInstance from '../index.js'

export type ListActionsSchema = {
  nextPicture: CompanionActionSchema<
    {
      input: string
    },
    void
  >
  previousPicture: CompanionActionSchema<
    {
      input: string
    },
    void
  >
  nextItem: CompanionActionSchema<
    {
      input: string
    },
    void
  >
  previousItem: CompanionActionSchema<
    {
      input: string
    },
    void
  >
  selectIndex: CompanionActionSchema<
    {
      input: string
      value: string
    },
    void
  >
  autoPlayFirst: CompanionActionSchema<
    {
      input: string
      functionID: 'AutoPlayFirst' | 'AutoPlayFirstOn' | 'AutoPlayFirstOff'
    },
    void
  >
  autoPlayNext: CompanionActionSchema<
    {
      input: string
      functionID: 'AutoPlayNext' | 'AutoPlayNextOn' | 'AutoPlayNextOff'
    },
    void
  >
  listShuffle: CompanionActionSchema<
    {
      input: string
    },
    void
  >
  listAdd: CompanionActionSchema<
    {
      input: string
      value: string
    },
    void
  >
  listRemove: CompanionActionSchema<
    {
      input: string
      value: string
    },
    void
  >
  listRemoveAll: CompanionActionSchema<
    {
      input: string
    },
    void
  >
  listExport: CompanionActionSchema<
    {
      input: string
      value: string
    },
    void
  >
  listShowHide: CompanionActionSchema<
    {
      input: string
    },
    void
  >
  listPlayOut: CompanionActionSchema<
    {
      input: string
    },
    void
  >
  listEnableDisableIndex: CompanionActionSchema<
    {
      type: 'Enable' | 'Disable'
      input: string
      value: number
    },
    void
  >
  listEnableDisableHighlighted: CompanionActionSchema<
    {
      type: 'Enable' | 'Disable' | 'Toggle'
      input: string
    },
    void
  >
  listItemHighlight: CompanionActionSchema<
    {
      value: number
    },
    void
  >
  listItemHighlightNextPrev: CompanionActionSchema<
    {
      type: 'Next' | 'Previous'
      index: number
    },
    void
  >
  listItemSelectHighlighted: EmptyOptions
}

//  ListItemSelectHighlighted

export const getListActions = (instance: VMixInstance, sendBasicCommand: SendBasicCommand): CompanionActionDefinitions<ListActionsSchema> => {
  return {
    nextPicture: {
      name: 'Lists - Next Picture/Slide',
      description: 'Selects next item in a Photo or Powerpoint type input',
      options: [options.input],
      callback: sendBasicCommand,
    },

    previousPicture: {
      name: 'Lists - Previous Picture/Slide',
      description: 'Selects previous item in a Photo or Powerpoint type input',
      options: [options.input],
      callback: sendBasicCommand,
    },

    nextItem: {
      name: 'Lists - Next List item',
      description: 'Selects next item in a List type input',
      options: [options.input],
      callback: sendBasicCommand,
    },

    previousItem: {
      name: 'Lists - Previous List item',
      description: 'Selects previous item in a List type input',
      options: [options.input],
      callback: sendBasicCommand,
    },

    selectIndex: {
      name: 'Lists - Select Specific Picture/Slide/Index',
      description: 'Selects specific item in a List type input',
      options: [
        options.input,
        {
          type: 'textinput',
          label: 'Select Index',
          id: 'value',
          default: '1',
          useVariables: true,
        },
      ],
      callback: sendBasicCommand,
    },

    autoPlayFirst: {
      name: 'Lists - Auto Play First',
      description: 'Toggle/On/Off automatically playing first item in a List with Transition',
      options: [
        options.input,
        {
          type: 'dropdown',
          label: 'Options',
          id: 'functionID',
          default: 'AutoPlayFirst',
          choices: [
            { id: 'AutoPlayFirst', label: 'Toggle' },
            { id: 'AutoPlayFirstOn', label: 'On' },
            { id: 'AutoPlayFirstOff', label: 'Off' },
          ],
          disableAutoExpression: true,
        },
      ],
      callback: sendBasicCommand,
    },

    autoPlayNext: {
      name: 'Lists - Auto Play Next',
      description: 'Toggle/On/Off automatically playing next item in a List',
      options: [
        options.input,
        {
          type: 'dropdown',
          label: 'Options',
          id: 'functionID',
          default: 'AutoPlayNext',
          choices: [
            { id: 'AutoPlayNext', label: 'Toggle' },
            { id: 'AutoPlayNextOn', label: 'On' },
            { id: 'AutoPlayNextOff', label: 'Off' },
          ],
          disableAutoExpression: true,
        },
      ],
      callback: sendBasicCommand,
    },

    listShuffle: {
      name: 'Lists - Shuffle List',
      description: 'Shuffles the items in a List',
      options: [options.input],
      callback: sendBasicCommand,
    },

    listAdd: {
      name: 'List - Add item to List',
      description: 'Add Filename to List',
      options: [
        options.input,
        {
          type: 'textinput',
          label: 'Filename',
          id: 'value',
          default: '',
          useVariables: true,
        },
      ],
      callback: sendBasicCommand,
    },

    listRemove: {
      name: 'List - Remove item from List',
      description: 'Remove an item from a List',
      options: [
        options.input,
        {
          type: 'textinput',
          label: 'Index',
          description: 'Index value starting from 1',
          id: 'value',
          default: '',
          useVariables: true,
        },
      ],
      callback: sendBasicCommand,
    },

    listRemoveAll: {
      name: 'List - Remove all items from List',
      description: 'Removes all items from a List Input',
      options: [options.input],
      callback: sendBasicCommand,
    },

    listExport: {
      name: 'List - Export List',
      description: 'Export List as M3U to Filename',
      options: [
        options.input,
        {
          type: 'textinput',
          label: 'Filename',
          id: 'value',
          default: '',
          useVariables: true,
        },
      ],
      callback: sendBasicCommand,
    },

    listShowHide: {
      name: 'List - Show/Hide List',
      description: 'Shows or Hides a List within the vMix UI',
      options: [options.input],
      callback: sendBasicCommand,
    },

    listPlayOut: {
      name: 'List - Play Out Highlighted item',
      description: 'Plays Out the Highlighted item (note, this may differ from the currently selected item in a List)',
      options: [options.input],
      callback: sendBasicCommand,
    },

    listEnableDisableIndex: {
      name: 'List - Enable / Disable item by Index',
      description: 'Enables or Disables the specified List item',
      options: [
        options.input,
        {
          type: 'dropdown',
          label: 'Enable / Disable',
          id: 'type',
          default: 'Enable',
          choices: [
            { id: 'Enable', label: 'Enable' },
            { id: 'Disable', label: 'Disable' },
          ],
          expressionDescription: `Valid Values: 'Enabled', 'Disabled'`,
        },
        {
          type: 'number',
          label: 'Index',
          id: 'value',
          description: 'Index starting from 1',
          default: 1,
          min: 1,
          max: 9999,
          step: 1,
        },
      ],
      callback: async (action) => {
        return instance.tcp.sendCommand(`FUNCTION ListItem${action.options.type} Input=${action.options.input}&Value=${action.options.value}`)
      },
    },

    listEnableDisableHighlighted: {
      name: 'List - Enable / Disable highlighted item',
      description: 'Enables or Disables highlighted List items',
      options: [
        options.input,
        {
          type: 'dropdown',
          label: 'Enable / Disable',
          id: 'type',
          default: 'Enable',
          choices: [
            { id: 'Enable', label: 'Enable' },
            { id: 'Disable', label: 'Disable' },
            { id: 'Toggle', label: 'Toggle' },
          ],
          expressionDescription: `Valid Values: 'Enabled', 'Disabled', 'Toggle'`,
        },
      ],
      callback: async (action) => {
        return instance.tcp.sendCommand(`FUNCTION ListItem${action.options.type}Highlighted Input=${action.options.input}`)
      },
    },

    listItemHighlight: {
      name: 'List - Highlight by Index',
      description: 'Highlights a specific index in all Lists',
      options: [
        {
          type: 'number',
          label: 'Index',
          id: 'value',
          description: 'Index starting from 1',
          default: 1,
          min: 1,
          max: 9999,
          step: 1,
        },
      ],
      callback: sendBasicCommand,
    },

    listItemHighlightNextPrev: {
      name: 'List - Highlight Next / Previous item in list',
      description: 'Highlights the Next or Previous item in all Lists',
      options: [
        {
          type: 'dropdown',
          label: 'Next / Previous',
          id: 'type',
          default: 'Next',
          choices: [
            { id: 'Next', label: 'Next' },
            { id: 'Previous', label: 'Previous' },
          ],
          expressionDescription: `Valid Values: 'Next', 'Previous'`,
        },
      ],
      callback: async (action) => {
        return instance.tcp.sendCommand(`FUNCTION ListItemHighlight${action.options.type}`)
      },
    },

    listItemSelectHighlighted: {
      name: 'List - Select Highlighted',
      description: 'Selects the first Highlighted item in a list',
      options: [],
      callback: sendBasicCommand,
    },
  }
}

export const vMixListFunctions: ActionFunctionsList<ListActionsSchema> = {
  nextPicture: ['NextPicture'],
  previousPicture: ['PreviousPicture'],
  nextItem: ['NextItem'],
  previousItem: ['PreviousItem'],
  selectIndex: ['SelectIndex'],
  autoPlayFirst: ['AutoPlayFirst', 'AutoPlayFirstOn', 'AutoPlayFirstOff'],
  autoPlayNext: ['AutoPlayNext', 'AutoPlayNextOn', 'AutoPlayNextOff'],
  listShuffle: ['ListShuffle'],
  listAdd: ['ListAdd'],
  listRemove: ['ListRemove'],
  listRemoveAll: ['ListRemoveAll'],
  listExport: ['ListExport'],
  listShowHide: ['ListShowHide'],
  listPlayOut: ['ListPlayOut'],
  listEnableDisableIndex: ['ListItemEnable', 'ListItemDisable'],
  listEnableDisableHighlighted: ['ListItemEnableHighlighted', 'ListItemDisableHighlighted', 'ListItemToggleHighlighted'],
  listItemHighlight: ['ListItemHighlight'],
  listItemHighlightNextPrev: ['ListItemHighlightNext', 'ListItemHighlightPrevious'],
  listItemSelectHighlighted: ['ListItemSelectHighlighted'],
}
