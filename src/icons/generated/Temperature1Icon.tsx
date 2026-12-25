import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Temperature1IconLight as Temperature1IconLightClassic, Temperature1IconRegular as Temperature1IconRegularClassic, Temperature1IconSolid as Temperature1IconSolidClassic, Temperature1IconThin as Temperature1IconThinClassic } from "../static/classic/t.js";
import { Temperature1IconDefault as Temperature1IconDefaultDuotone, Temperature1IconLight as Temperature1IconLightDuotone, Temperature1IconRegular as Temperature1IconRegularDuotone, Temperature1IconThin as Temperature1IconThinDuotone } from "../static/duotone/t.js";
import { Temperature1IconLight as Temperature1IconLightSharp, Temperature1IconRegular as Temperature1IconRegularSharp, Temperature1IconSolid as Temperature1IconSolidSharp, Temperature1IconThin as Temperature1IconThinSharp } from "../static/sharp/t.js";
import { Temperature1IconLight as Temperature1IconLightSharpDuotone, Temperature1IconRegular as Temperature1IconRegularSharpDuotone, Temperature1IconSolid as Temperature1IconSolidSharpDuotone, Temperature1IconThin as Temperature1IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Temperature1IconLightClassic,
    "regular": Temperature1IconRegularClassic,
    "solid": Temperature1IconSolidClassic,
    "thin": Temperature1IconThinClassic,
  },
  "duotone": {
    "default": Temperature1IconDefaultDuotone,
    "light": Temperature1IconLightDuotone,
    "regular": Temperature1IconRegularDuotone,
    "thin": Temperature1IconThinDuotone,
  },
  "sharp": {
    "light": Temperature1IconLightSharp,
    "regular": Temperature1IconRegularSharp,
    "solid": Temperature1IconSolidSharp,
    "thin": Temperature1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Temperature1IconLightSharpDuotone,
    "regular": Temperature1IconRegularSharpDuotone,
    "solid": Temperature1IconSolidSharpDuotone,
    "thin": Temperature1IconThinSharpDuotone,
  },
};

export const Temperature1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
