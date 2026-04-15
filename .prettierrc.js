// @ts-check

/** @type {import("prettier").Config} */
export default {
  // 单行代码字符数限制
  printWidth: 100,
  bracketSpacing: true,
  singleQuote: false,
  arrowParens: "avoid",
  trailingComma: "none",
  // vue template 中的结束标签结尾尖括号掉到了下一行
  htmlWhitespaceSensitivity: "ignore",
  // .vue 文件，不缩进 <script> 和 <style> 里的内容
  vueIndentScriptAndStyle: false
};
