import { StringColumn, Table } from '@servicenow/sdk/core'

export const x_2340392_testlast_xx = Table({
    actions: {
        read: true,
        update: false,
        delete: false,
        create: false,
    },
    allowClientScripts: false,
    allowConfiguration: false,
    allowNewFields: false,
    allowUiActions: false,
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    display: 'yy',
    label: 'XX',
    name: 'x_2340392_testlast_xx',
    schema: {
        yy: StringColumn({
            label: 'YY',
            maxLength: 40,
        }),
    },
})
