import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownToBracketIconRegular as ArrowDownToBracketIconRegularChisel } from "../static/chisel/a.js";
import { ArrowDownToBracketIconLight as ArrowDownToBracketIconLightClassic, ArrowDownToBracketIconRegular as ArrowDownToBracketIconRegularClassic, ArrowDownToBracketIconSolid as ArrowDownToBracketIconSolidClassic, ArrowDownToBracketIconThin as ArrowDownToBracketIconThinClassic } from "../static/classic/a.js";
import { ArrowDownToBracketIconDefault as ArrowDownToBracketIconDefaultDuotone, ArrowDownToBracketIconLight as ArrowDownToBracketIconLightDuotone, ArrowDownToBracketIconRegular as ArrowDownToBracketIconRegularDuotone, ArrowDownToBracketIconThin as ArrowDownToBracketIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownToBracketIconThin as ArrowDownToBracketIconThinGraphite } from "../static/graphite/a.js";
import { ArrowDownToBracketIconDuoSolid as ArrowDownToBracketIconDuoSolidNotdog, ArrowDownToBracketIconSolid as ArrowDownToBracketIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowDownToBracketIconRegular as ArrowDownToBracketIconRegularPixel } from "../static/pixel/a.js";
import { ArrowDownToBracketIconLight as ArrowDownToBracketIconLightSharp, ArrowDownToBracketIconRegular as ArrowDownToBracketIconRegularSharp, ArrowDownToBracketIconSolid as ArrowDownToBracketIconSolidSharp, ArrowDownToBracketIconThin as ArrowDownToBracketIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownToBracketIconLight as ArrowDownToBracketIconLightSharpDuotone, ArrowDownToBracketIconRegular as ArrowDownToBracketIconRegularSharpDuotone, ArrowDownToBracketIconSolid as ArrowDownToBracketIconSolidSharpDuotone, ArrowDownToBracketIconThin as ArrowDownToBracketIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowDownToBracketIconDuoSemibold as ArrowDownToBracketIconDuoSemiboldUtility, ArrowDownToBracketIconFillSemibold as ArrowDownToBracketIconFillSemiboldUtility, ArrowDownToBracketIconSemibold as ArrowDownToBracketIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowDownToBracketIconSemibold as ArrowDownToBracketIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowDownToBracketIconRegularChisel,
  },
  "classic": {
    "light": ArrowDownToBracketIconLightClassic,
    "regular": ArrowDownToBracketIconRegularClassic,
    "solid": ArrowDownToBracketIconSolidClassic,
    "thin": ArrowDownToBracketIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownToBracketIconDefaultDuotone,
    "light": ArrowDownToBracketIconLightDuotone,
    "regular": ArrowDownToBracketIconRegularDuotone,
    "thin": ArrowDownToBracketIconThinDuotone,
  },
  "graphite": {
    "thin": ArrowDownToBracketIconThinGraphite,
  },
  "notdog": {
    "duo-solid": ArrowDownToBracketIconDuoSolidNotdog,
    "solid": ArrowDownToBracketIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowDownToBracketIconRegularPixel,
  },
  "sharp": {
    "light": ArrowDownToBracketIconLightSharp,
    "regular": ArrowDownToBracketIconRegularSharp,
    "solid": ArrowDownToBracketIconSolidSharp,
    "thin": ArrowDownToBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownToBracketIconLightSharpDuotone,
    "regular": ArrowDownToBracketIconRegularSharpDuotone,
    "solid": ArrowDownToBracketIconSolidSharpDuotone,
    "thin": ArrowDownToBracketIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowDownToBracketIconDuoSemiboldUtility,
    "fill-semibold": ArrowDownToBracketIconFillSemiboldUtility,
    "semibold": ArrowDownToBracketIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowDownToBracketIconSemiboldWhiteboard,
  },
};

export const ArrowDownToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
