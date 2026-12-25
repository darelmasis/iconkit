import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { H6IconLight as H6IconLightClassic, H6IconRegular as H6IconRegularClassic, H6IconSolid as H6IconSolidClassic, H6IconThin as H6IconThinClassic } from "../static/classic/h.js";
import { H6IconDefault as H6IconDefaultDuotone, H6IconLight as H6IconLightDuotone, H6IconRegular as H6IconRegularDuotone, H6IconThin as H6IconThinDuotone } from "../static/duotone/h.js";
import { H6IconLight as H6IconLightSharp, H6IconRegular as H6IconRegularSharp, H6IconSolid as H6IconSolidSharp, H6IconThin as H6IconThinSharp } from "../static/sharp/h.js";
import { H6IconLight as H6IconLightSharpDuotone, H6IconRegular as H6IconRegularSharpDuotone, H6IconSolid as H6IconSolidSharpDuotone, H6IconThin as H6IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": H6IconLightClassic,
    "regular": H6IconRegularClassic,
    "solid": H6IconSolidClassic,
    "thin": H6IconThinClassic,
  },
  "duotone": {
    "default": H6IconDefaultDuotone,
    "light": H6IconLightDuotone,
    "regular": H6IconRegularDuotone,
    "thin": H6IconThinDuotone,
  },
  "sharp": {
    "light": H6IconLightSharp,
    "regular": H6IconRegularSharp,
    "solid": H6IconSolidSharp,
    "thin": H6IconThinSharp,
  },
  "sharp-duotone": {
    "light": H6IconLightSharpDuotone,
    "regular": H6IconRegularSharpDuotone,
    "solid": H6IconSolidSharpDuotone,
    "thin": H6IconThinSharpDuotone,
  },
};

export const H6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
