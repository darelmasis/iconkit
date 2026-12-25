import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Battery3IconLight as Battery3IconLightClassic, Battery3IconRegular as Battery3IconRegularClassic, Battery3IconSolid as Battery3IconSolidClassic, Battery3IconThin as Battery3IconThinClassic } from "../static/classic/b.js";
import { Battery3IconDefault as Battery3IconDefaultDuotone, Battery3IconLight as Battery3IconLightDuotone, Battery3IconRegular as Battery3IconRegularDuotone, Battery3IconThin as Battery3IconThinDuotone } from "../static/duotone/b.js";
import { Battery3IconDuoRegular as Battery3IconDuoRegularJelly, Battery3IconFillRegular as Battery3IconFillRegularJelly, Battery3IconRegular as Battery3IconRegularJelly } from "../static/jelly/b.js";
import { Battery3IconSolid as Battery3IconSolidMosaic } from "../static/mosaic/b.js";
import { Battery3IconRegular as Battery3IconRegularPixel } from "../static/pixel/b.js";
import { Battery3IconLight as Battery3IconLightSharp, Battery3IconRegular as Battery3IconRegularSharp, Battery3IconSolid as Battery3IconSolidSharp, Battery3IconThin as Battery3IconThinSharp } from "../static/sharp/b.js";
import { Battery3IconLight as Battery3IconLightSharpDuotone, Battery3IconRegular as Battery3IconRegularSharpDuotone, Battery3IconSolid as Battery3IconSolidSharpDuotone, Battery3IconThin as Battery3IconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { Battery3IconDuoSemibold as Battery3IconDuoSemiboldUtility, Battery3IconFillSemibold as Battery3IconFillSemiboldUtility, Battery3IconSemibold as Battery3IconSemiboldUtility } from "../static/utility/b.js";
import { Battery3IconSemibold as Battery3IconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Battery3IconLightClassic,
    "regular": Battery3IconRegularClassic,
    "solid": Battery3IconSolidClassic,
    "thin": Battery3IconThinClassic,
  },
  "duotone": {
    "default": Battery3IconDefaultDuotone,
    "light": Battery3IconLightDuotone,
    "regular": Battery3IconRegularDuotone,
    "thin": Battery3IconThinDuotone,
  },
  "jelly": {
    "duo-regular": Battery3IconDuoRegularJelly,
    "fill-regular": Battery3IconFillRegularJelly,
    "regular": Battery3IconRegularJelly,
  },
  "mosaic": {
    "solid": Battery3IconSolidMosaic,
  },
  "pixel": {
    "regular": Battery3IconRegularPixel,
  },
  "sharp": {
    "light": Battery3IconLightSharp,
    "regular": Battery3IconRegularSharp,
    "solid": Battery3IconSolidSharp,
    "thin": Battery3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Battery3IconLightSharpDuotone,
    "regular": Battery3IconRegularSharpDuotone,
    "solid": Battery3IconSolidSharpDuotone,
    "thin": Battery3IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": Battery3IconDuoSemiboldUtility,
    "fill-semibold": Battery3IconFillSemiboldUtility,
    "semibold": Battery3IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": Battery3IconSemiboldWhiteboard,
  },
};

export const Battery3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
