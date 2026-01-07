import { config as sbBaseConfig, plugins as sbBasePlugins, rules as sbBaseRules } from '@sb-lint/eslint-config-base'
import { config as sbTsConfig, plugins as sbTsPlugins, rules as sbTsRules } from '@sb-lint/eslint-config-ts'
import pluginVue from 'eslint-plugin-vue'
import tsEslint from 'typescript-eslint'

export default [
    {
        ignores: ["dist/**", "node_modules/**"],
    },
    ...sbBaseConfig,
    ...sbTsConfig,
    ...pluginVue.configs['flat/recommended'],
    {
        files: ['*.vue', '**/*.vue'],
        languageOptions: {
            parserOptions: {
                projectService: true,
                extraFileExtensions: ['.vue'],
                parser: tsEslint.parser
            }
        },
        plugins: {
            ...sbBasePlugins,
            ...sbTsPlugins
        },
        rules: {
            ...sbBaseRules,
            ...sbTsRules,
            'vue/html-indent': ['warn', 4, {
                baseIndent: 1,
            }],
            '@stylistic/indent': 'off',
            'vue/require-default-prop': 'off',
            'vue/multi-word-component-names': 'off'
        }
    },
]
