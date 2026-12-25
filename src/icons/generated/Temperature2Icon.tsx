import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Temperature2IconLight as Temperature2IconLightClassic, Temperature2IconRegular as Temperature2IconRegularClassic, Temperature2IconSolid as Temperature2IconSolidClassic, Temperature2IconThin as Temperature2IconThinClassic } from "../static/classic/t.js";
import { Temperature2IconDefault as Temperature2IconDefaultDuotone, Temperature2IconLight as Temperature2IconLightDuotone, Temperature2IconRegular as Temperature2IconRegularDuotone, Temperature2IconThin as Temperature2IconThinDuotone } from "../static/duotone/t.js";
import { Temperature2IconLight as Temperature2IconLightSharp, Temperature2IconRegular as Temperature2IconRegularSharp, Temperature2IconSolid as Temperature2IconSolidSharp, Temperature2IconThin as Temperature2IconThinSharp } from "../static/sharp/t.js";
import { Temperature2IconLight as Temperature2IconLightSharpDuotone, Temperature2IconRegular as Temperature2IconRegularSharpDuotone, Temperature2IconSolid as Temperature2IconSolidSharpDuotone, Temperature2IconThin as Temperature2IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Temperature2IconLightClassic,
    "regular": Temperature2IconRegularClassic,
    "solid": Temperature2IconSolidClassic,
    "thin": Temperature2IconThinClassic,
  },
  "duotone": {
    "default": Temperature2IconDefaultDuotone,
    "light": Temperature2IconLightDuotone,
    "regular": Temperature2IconRegularDuotone,
    "thin": Temperature2IconThinDuotone,
  },
  "sharp": {
    "light": Temperature2IconLightSharp,
    "regular": Temperature2IconRegularSharp,
    "solid": Temperature2IconSolidSharp,
    "thin": Temperature2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Temperature2IconLightSharpDuotone,
    "regular": Temperature2IconRegularSharpDuotone,
    "solid": Temperature2IconSolidSharpDuotone,
    "thin": Temperature2IconThinSharpDuotone,
  },
};

export const Temperature2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
