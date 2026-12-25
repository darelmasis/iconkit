import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommandIconLight as CommandIconLightClassic, CommandIconRegular as CommandIconRegularClassic, CommandIconSolid as CommandIconSolidClassic, CommandIconThin as CommandIconThinClassic } from "../static/classic/c.js";
import { CommandIconDefault as CommandIconDefaultDuotone, CommandIconLight as CommandIconLightDuotone, CommandIconRegular as CommandIconRegularDuotone, CommandIconThin as CommandIconThinDuotone } from "../static/duotone/c.js";
import { CommandIconDuoRegular as CommandIconDuoRegularJelly, CommandIconFillRegular as CommandIconFillRegularJelly, CommandIconRegular as CommandIconRegularJelly } from "../static/jelly/c.js";
import { CommandIconRegular as CommandIconRegularPixel } from "../static/pixel/c.js";
import { CommandIconLight as CommandIconLightSharp, CommandIconRegular as CommandIconRegularSharp, CommandIconSolid as CommandIconSolidSharp, CommandIconThin as CommandIconThinSharp } from "../static/sharp/c.js";
import { CommandIconLight as CommandIconLightSharpDuotone, CommandIconRegular as CommandIconRegularSharpDuotone, CommandIconSolid as CommandIconSolidSharpDuotone, CommandIconThin as CommandIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CommandIconDuoSemibold as CommandIconDuoSemiboldUtility, CommandIconFillSemibold as CommandIconFillSemiboldUtility, CommandIconSemibold as CommandIconSemiboldUtility } from "../static/utility/c.js";
import { CommandIconSemibold as CommandIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommandIconLightClassic,
    "regular": CommandIconRegularClassic,
    "solid": CommandIconSolidClassic,
    "thin": CommandIconThinClassic,
  },
  "duotone": {
    "default": CommandIconDefaultDuotone,
    "light": CommandIconLightDuotone,
    "regular": CommandIconRegularDuotone,
    "thin": CommandIconThinDuotone,
  },
  "jelly": {
    "duo-regular": CommandIconDuoRegularJelly,
    "fill-regular": CommandIconFillRegularJelly,
    "regular": CommandIconRegularJelly,
  },
  "pixel": {
    "regular": CommandIconRegularPixel,
  },
  "sharp": {
    "light": CommandIconLightSharp,
    "regular": CommandIconRegularSharp,
    "solid": CommandIconSolidSharp,
    "thin": CommandIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommandIconLightSharpDuotone,
    "regular": CommandIconRegularSharpDuotone,
    "solid": CommandIconSolidSharpDuotone,
    "thin": CommandIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CommandIconDuoSemiboldUtility,
    "fill-semibold": CommandIconFillSemiboldUtility,
    "semibold": CommandIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CommandIconSemiboldWhiteboard,
  },
};

export const CommandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
