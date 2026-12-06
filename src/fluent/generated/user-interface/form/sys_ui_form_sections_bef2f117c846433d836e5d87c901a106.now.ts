import { default_view, Form } from '@servicenow/sdk/core'

Form({
    table: 'x_2340392_testlast_xx',
    view: default_view,
    sections: [
        {
            caption: 'XX',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            field: 'yy',
                            type: 'table_field',
                        },
                    ],
                },
            ],
        },
    ],
})
