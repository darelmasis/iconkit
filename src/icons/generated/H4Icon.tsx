import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { H4IconLight as H4IconLightClassic, H4IconRegular as H4IconRegularClassic, H4IconSolid as H4IconSolidClassic, H4IconThin as H4IconThinClassic } from "../static/classic/h.js";
import { H4IconDefault as H4IconDefaultDuotone, H4IconLight as H4IconLightDuotone, H4IconRegular as H4IconRegularDuotone, H4IconThin as H4IconThinDuotone } from "../static/duotone/h.js";
import { H4IconLight as H4IconLightSharp, H4IconRegular as H4IconRegularSharp, H4IconSolid as H4IconSolidSharp, H4IconThin as H4IconThinSharp } from "../static/sharp/h.js";
import { H4IconLight as H4IconLightSharpDuotone, H4IconRegular as H4IconRegularSharpDuotone, H4IconSolid as H4IconSolidSharpDuotone, H4IconThin as H4IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": H4IconLightClassic,
    "regular": H4IconRegularClassic,
    "solid": H4IconSolidClassic,
    "thin": H4IconThinClassic,
  },
  "duotone": {
    "default": H4IconDefaultDuotone,
    "light": H4IconLightDuotone,
    "regular": H4IconRegularDuotone,
    "thin": H4IconThinDuotone,
  },
  "sharp": {
    "light": H4IconLightSharp,
    "regular": H4IconRegularSharp,
    "solid": H4IconSolidSharp,
    "thin": H4IconThinSharp,
  },
  "sharp-duotone": {
    "light": H4IconLightSharpDuotone,
    "regular": H4IconRegularSharpDuotone,
    "solid": H4IconSolidSharpDuotone,
    "thin": H4IconThinSharpDuotone,
  },
};

export const H4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
