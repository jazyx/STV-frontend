/**
 * frontend/src/utilities/textWidth.js
 *
 * + Creates a reusable canvas element on first use. This is never
 *   added to the DOM
 * + Expects a custom CSS property named --font, with a structure
 *   like:
 *     --font: 16px Avenir, Helvetica, Arial, sans-serif;
 *   However, a customFont can be defined once, or on each call
 *   If no font is defined, context's custom "10px sans-serif"
 *   font will be used.
 */


const TAG_REGEX = /<\/?[a-z0-9=" -]+>/g
let context
let font


/**
 * @param {string} text should contain no \n or return characters
 *                 as context.measureText will ignore these, and
 *                 will place all characters together in a single
 *                 line.
 * @param {*} customFont is optional. If used, it should have the
 *                 structure "<font-size> <font-family>". For
 *                 example '2vmin "Google Sans",Roboto,sans-serif'
 * @returns        the width of the given string in the
 *                 appropriate font in pixels (as a decimal number)
 */
export
function getTextLength(text, customFont) {
  if (!context) {
    context = document.createElement("canvas").getContext("2d")
  }

  if (!font || customFont) {
    if (typeof customFont === "string") {
      // Assume that customFont has the correct structure:
      // [ [ <'font-style'> || <font-variant-css2> || <'font-weight'> || <font-width-css3> ]? <'font-size'> [ / <'line-height'> ]? <'font-family'># ] | <system-family-name>

    } else {
      customFont = undefined
    }

    const font = customFont
     || getComputedStyle(document.body).getPropertyValue("--font")
    context.font = font
  }

  const metrics = context.measureText(text);
  return metrics.actualBoundingBoxRight + metrics.actualBoundingBoxLeft;
}



/**
 * @param {*} lineArray can be an array of:
 *            + simple strings, with no paired <> chunks
 *            + a line of HTML, with <> tags
 *            + an object with an .html property with a value
 *              like { __html: "HTML string with <tags>"}, which
 *              can be used with React's dangerouslySetInnerHTML()
 * @returns the longest string in the array
 */
export
function getLongestLine(lineArray) {
  let longest = ""
  let maxLength = 0

  lineArray.forEach( line => {
    const html = line.html?.__html || line

    if (typeof html === "string") {
      // Strip any HTML tags
      const text = html.replace(/<\/?[a-z0-9=" -]+>/g, "")
      const lines = text.split("\n")

      lines.forEach( line => {
        // Calculate the length of each line in what is left
        const length = getTextLength(line)
        // Check if this line is longer than any previous lines
        if (maxLength < length) {
          maxLength = length
          longest = line
        }
      })
    }
  })

  return longest
}