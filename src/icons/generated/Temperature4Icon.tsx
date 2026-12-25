import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Temperature4IconLight as Temperature4IconLightClassic, Temperature4IconRegular as Temperature4IconRegularClassic, Temperature4IconSolid as Temperature4IconSolidClassic, Temperature4IconThin as Temperature4IconThinClassic } from "../static/classic/t.js";
import { Temperature4IconDefault as Temperature4IconDefaultDuotone, Temperature4IconLight as Temperature4IconLightDuotone, Temperature4IconRegular as Temperature4IconRegularDuotone, Temperature4IconThin as Temperature4IconThinDuotone } from "../static/duotone/t.js";
import { Temperature4IconLight as Temperature4IconLightSharp, Temperature4IconRegular as Temperature4IconRegularSharp, Temperature4IconSolid as Temperature4IconSolidSharp, Temperature4IconThin as Temperature4IconThinSharp } from "../static/sharp/t.js";
import { Temperature4IconLight as Temperature4IconLightSharpDuotone, Temperature4IconRegular as Temperature4IconRegularSharpDuotone, Temperature4IconSolid as Temperature4IconSolidSharpDuotone, Temperature4IconThin as Temperature4IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Temperature4IconLightClassic,
    "regular": Temperature4IconRegularClassic,
    "solid": Temperature4IconSolidClassic,
    "thin": Temperature4IconThinClassic,
  },
  "duotone": {
    "default": Temperature4IconDefaultDuotone,
    "light": Temperature4IconLightDuotone,
    "regular": Temperature4IconRegularDuotone,
    "thin": Temperature4IconThinDuotone,
  },
  "sharp": {
    "light": Temperature4IconLightSharp,
    "regular": Temperature4IconRegularSharp,
    "solid": Temperature4IconSolidSharp,
    "thin": Temperature4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Temperature4IconLightSharpDuotone,
    "regular": Temperature4IconRegularSharpDuotone,
    "solid": Temperature4IconSolidSharpDuotone,
    "thin": Temperature4IconThinSharpDuotone,
  },
};

export const Temperature4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
