import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ItalicIconRegular as ItalicIconRegularChisel } from "../static/chisel/i.js";
import { ItalicIconLight as ItalicIconLightClassic, ItalicIconRegular as ItalicIconRegularClassic, ItalicIconSolid as ItalicIconSolidClassic, ItalicIconThin as ItalicIconThinClassic } from "../static/classic/i.js";
import { ItalicIconLight as ItalicIconLightDuotone, ItalicIconRegular as ItalicIconRegularDuotone, ItalicIconThin as ItalicIconThinDuotone } from "../static/duotone/i.js";
import { ItalicIconDuoRegular as ItalicIconDuoRegularJelly, ItalicIconFillRegular as ItalicIconFillRegularJelly, ItalicIconRegular as ItalicIconRegularJelly } from "../static/jelly/i.js";
import { ItalicIconLight as ItalicIconLightSharp, ItalicIconRegular as ItalicIconRegularSharp, ItalicIconSolid as ItalicIconSolidSharp, ItalicIconThin as ItalicIconThinSharp } from "../static/sharp/i.js";
import { ItalicIconLight as ItalicIconLightSharpDuotone, ItalicIconRegular as ItalicIconRegularSharpDuotone, ItalicIconThin as ItalicIconThinSharpDuotone } from "../static/sharp-duotone/i.js";
import { ItalicIconDuoSemibold as ItalicIconDuoSemiboldUtility, ItalicIconFillSemibold as ItalicIconFillSemiboldUtility, ItalicIconSemibold as ItalicIconSemiboldUtility } from "../static/utility/i.js";
import { ItalicIconSemibold as ItalicIconSemiboldWhiteboard } from "../static/whiteboard/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ItalicIconRegularChisel,
  },
  "classic": {
    "light": ItalicIconLightClassic,
    "regular": ItalicIconRegularClassic,
    "solid": ItalicIconSolidClassic,
    "thin": ItalicIconThinClassic,
  },
  "duotone": {
    "light": ItalicIconLightDuotone,
    "regular": ItalicIconRegularDuotone,
    "thin": ItalicIconThinDuotone,
  },
  "jelly": {
    "duo-regular": ItalicIconDuoRegularJelly,
    "fill-regular": ItalicIconFillRegularJelly,
    "regular": ItalicIconRegularJelly,
  },
  "sharp": {
    "light": ItalicIconLightSharp,
    "regular": ItalicIconRegularSharp,
    "solid": ItalicIconSolidSharp,
    "thin": ItalicIconThinSharp,
  },
  "sharp-duotone": {
    "light": ItalicIconLightSharpDuotone,
    "regular": ItalicIconRegularSharpDuotone,
    "thin": ItalicIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ItalicIconDuoSemiboldUtility,
    "fill-semibold": ItalicIconFillSemiboldUtility,
    "semibold": ItalicIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ItalicIconSemiboldWhiteboard,
  },
};

export const ItalicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
