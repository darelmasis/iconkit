import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Temperature3IconLight as Temperature3IconLightClassic, Temperature3IconRegular as Temperature3IconRegularClassic, Temperature3IconSolid as Temperature3IconSolidClassic, Temperature3IconThin as Temperature3IconThinClassic } from "../static/classic/t.js";
import { Temperature3IconDefault as Temperature3IconDefaultDuotone, Temperature3IconLight as Temperature3IconLightDuotone, Temperature3IconRegular as Temperature3IconRegularDuotone, Temperature3IconThin as Temperature3IconThinDuotone } from "../static/duotone/t.js";
import { Temperature3IconLight as Temperature3IconLightSharp, Temperature3IconRegular as Temperature3IconRegularSharp, Temperature3IconSolid as Temperature3IconSolidSharp, Temperature3IconThin as Temperature3IconThinSharp } from "../static/sharp/t.js";
import { Temperature3IconLight as Temperature3IconLightSharpDuotone, Temperature3IconRegular as Temperature3IconRegularSharpDuotone, Temperature3IconSolid as Temperature3IconSolidSharpDuotone, Temperature3IconThin as Temperature3IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Temperature3IconLightClassic,
    "regular": Temperature3IconRegularClassic,
    "solid": Temperature3IconSolidClassic,
    "thin": Temperature3IconThinClassic,
  },
  "duotone": {
    "default": Temperature3IconDefaultDuotone,
    "light": Temperature3IconLightDuotone,
    "regular": Temperature3IconRegularDuotone,
    "thin": Temperature3IconThinDuotone,
  },
  "sharp": {
    "light": Temperature3IconLightSharp,
    "regular": Temperature3IconRegularSharp,
    "solid": Temperature3IconSolidSharp,
    "thin": Temperature3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Temperature3IconLightSharpDuotone,
    "regular": Temperature3IconRegularSharpDuotone,
    "solid": Temperature3IconSolidSharpDuotone,
    "thin": Temperature3IconThinSharpDuotone,
  },
};

export const Temperature3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
