import parser from '@typescript-eslint/parser'
export default [{
  files: ['app/**/*.{js,jsx,ts,tsx}', '*.test.mjs'],
  languageOptions: {parser,parserOptions:{ecmaFeatures:{jsx:true}}},
  rules: {
    'no-debugger':'error','no-dupe-keys':'error','no-duplicate-case':'error',
    'no-unreachable':'error','no-unsafe-finally':'error','no-constant-condition':['error',{checkLoops:false}],
    'no-async-promise-executor':'error','no-self-assign':'error','valid-typeof':'error',
    'no-fallthrough':'error','no-unsafe-negation':'error','no-cond-assign':'error'
  }
}]
