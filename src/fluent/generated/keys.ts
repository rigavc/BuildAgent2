import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '24e05d99071b40e7b24e643e9928debc'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'e7b0b383911e4958aad25d9f2cefdb7e'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '558614bc15ed4e48b48209ad65bff3a5'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '1a5acaa6a600414cbaba84dd8c7eb2ad'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: 'cda3f18533d74989a4c5c2ffb79789b1'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_section'
                        id: '250bc86e6968425ab246fa280903965a'
                        key: {
                            name: 'x_2340392_testlast_xx'
                            caption: 'XX'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51f38229bf3e4588ade6573411541544'
                        key: {
                            name: 'x_2340392_testlast_xx'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '971a71770f8145a9a2c4a1e79f508ce7'
                        key: {
                            sys_ui_section: {
                                id: '250bc86e6968425ab246fa280903965a'
                                key: {
                                    name: 'x_2340392_testlast_xx'
                                    caption: 'XX'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'yy'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'a7f10e4e4ef7400e9837e4c4c8db0a3a'
                        key: {
                            sys_ui_form: {
                                id: 'bef2f117c846433d836e5d87c901a106'
                                key: {
                                    name: 'x_2340392_testlast_xx'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '250bc86e6968425ab246fa280903965a'
                                key: {
                                    name: 'x_2340392_testlast_xx'
                                    caption: 'XX'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a9c003eeb3054319b886587a0b34c7ea'
                        key: {
                            name: 'x_2340392_testlast_xx'
                            element: 'yy'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b7bfcddf81dd4e2b99bd3323bfce0d71'
                        key: {
                            name: 'x_2340392_testlast_xx'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bd4b16497c824b82b5afadd43cdc406c'
                        key: {
                            name: 'x_2340392_testlast_xx'
                            element: 'yy'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'bef2f117c846433d836e5d87c901a106'
                        key: {
                            name: 'x_2340392_testlast_xx'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c26b376dcd6f4b9faa90b7295fa240f3'
                        key: {
                            name: 'x_2340392_testlast_xx'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
