import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Battery1IconLight as Battery1IconLightClassic, Battery1IconRegular as Battery1IconRegularClassic, Battery1IconSolid as Battery1IconSolidClassic, Battery1IconThin as Battery1IconThinClassic } from "../static/classic/b.js";
import { Battery1IconDefault as Battery1IconDefaultDuotone, Battery1IconLight as Battery1IconLightDuotone, Battery1IconRegular as Battery1IconRegularDuotone, Battery1IconThin as Battery1IconThinDuotone } from "../static/duotone/b.js";
import { Battery1IconDuoRegular as Battery1IconDuoRegularJelly, Battery1IconFillRegular as Battery1IconFillRegularJelly, Battery1IconRegular as Battery1IconRegularJelly } from "../static/jelly/b.js";
import { Battery1IconRegular as Battery1IconRegularPixel } from "../static/pixel/b.js";
import { Battery1IconLight as Battery1IconLightSharp, Battery1IconRegular as Battery1IconRegularSharp, Battery1IconSolid as Battery1IconSolidSharp, Battery1IconThin as Battery1IconThinSharp } from "../static/sharp/b.js";
import { Battery1IconLight as Battery1IconLightSharpDuotone, Battery1IconRegular as Battery1IconRegularSharpDuotone, Battery1IconSolid as Battery1IconSolidSharpDuotone, Battery1IconThin as Battery1IconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Battery1IconLightClassic,
    "regular": Battery1IconRegularClassic,
    "solid": Battery1IconSolidClassic,
    "thin": Battery1IconThinClassic,
  },
  "duotone": {
    "default": Battery1IconDefaultDuotone,
    "light": Battery1IconLightDuotone,
    "regular": Battery1IconRegularDuotone,
    "thin": Battery1IconThinDuotone,
  },
  "jelly": {
    "duo-regular": Battery1IconDuoRegularJelly,
    "fill-regular": Battery1IconFillRegularJelly,
    "regular": Battery1IconRegularJelly,
  },
  "pixel": {
    "regular": Battery1IconRegularPixel,
  },
  "sharp": {
    "light": Battery1IconLightSharp,
    "regular": Battery1IconRegularSharp,
    "solid": Battery1IconSolidSharp,
    "thin": Battery1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Battery1IconLightSharpDuotone,
    "regular": Battery1IconRegularSharpDuotone,
    "solid": Battery1IconSolidSharpDuotone,
    "thin": Battery1IconThinSharpDuotone,
  },
};

export const Battery1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
