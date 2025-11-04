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
 * @param {*} remember: if remember is truthy and customFont is set
 *                 then its value will be stored for future use, so
 *                 customFont will not need to be sent again.
 * @returns        the width of the given string in the
 *                 appropriate font in pixels (as a decimal number)
 */
export
function getTextLength(text, customFont, remember) {
  if (!context) {
    context = document.createElement("canvas").getContext("2d")
  }

  if (customFont) {
    if (typeof customFont === "string") {
      // Assume that customFont has the correct structure:
      // [ [ <'font-style'> || <font-variant-css2> || <'font-weight'> || <font-width-css3> ]? <'font-size'> [ / <'line-height'> ]? <'font-family'># ] | <system-family-name>

      if (remember) {
        font = customFont
      }

    } else {
      customFont = undefined
    }
  }

  if (!font && !customFont) {
    font = getComputedStyle(document.body)
           .getPropertyValue("--font")
  } // may still be undefined, so default will be "10px sans-serif"
  const fontToUse =  customFont || font

  context.font = fontToUse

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


/**
 * @param {*} text    // should be a string
 * @param {*} width   // target width for the text in pixels
 * 
 * The font property has a structure like "italic 16px sans-serif"
 * This is can be constructed from `${styling} ${size}px ${family}`
 * @param {*} styling // font-style -variant -weight -width
 *          font-size // TBD
 * @param {*} family  // (font name)* fontt-family
 * 
 * Calculates a font-size which will make the text (almost) fit
 * into width. It may be up to 1% smaller than the perfect size.
 * 
 * @returns a pixel font-size: <number> (without "px")
 */
export
const getFontSizeToFit = ({ text, width=99, styling, family}) => {
  if (typeof text !== "string") {
    return "16px" // default value
  }

  width = parseFloat(width) // remove "px" if present
  if (isNaN(width)) {
    return "16px"
  }

  if (!family || typeof family !== "string") {
    family = getComputedStyle(document.body)
             .getPropertyValue("--font-family")
  } else {
    // Assume that fontFamily has the correct structure:
    // <'font-family'># ] | <system-family-name>
  }

  if (!styling || typeof styling !== "string") {
    styling = getComputedStyle(document.body)
              .getPropertyValue("--font-styling")
           || ""
  } else {
    // Assume that styling has the correct structure:
    // [ [ <'font-style'> || <font-variant-css2> || 
    //    <'font-weight'> || <font-width-css3> ]?
  }

  // Prepare to get within 1% of width, but slightly less
  const target = width / 100
  // Start with a guess
  const adjust =  width / text.length
  let size = adjust

  let loops = 10
  let ratio = 2

  while (loops--) {
    const font = `${styling} ${size}px ${family}`
    const length = getTextLength(text, font)
    const close = width - length

    if (close < 0) {
      size -= adjust * ratio

    } else if (close < target) {
      break

    } else {
      size += adjust * ratio
    }

    ratio /= 2
  }

  return size
}