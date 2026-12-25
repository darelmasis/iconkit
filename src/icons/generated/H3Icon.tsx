import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { H3IconLight as H3IconLightClassic, H3IconRegular as H3IconRegularClassic, H3IconSolid as H3IconSolidClassic, H3IconThin as H3IconThinClassic } from "../static/classic/h.js";
import { H3IconDefault as H3IconDefaultDuotone, H3IconLight as H3IconLightDuotone, H3IconRegular as H3IconRegularDuotone, H3IconThin as H3IconThinDuotone } from "../static/duotone/h.js";
import { H3IconLight as H3IconLightSharp, H3IconRegular as H3IconRegularSharp, H3IconSolid as H3IconSolidSharp, H3IconThin as H3IconThinSharp } from "../static/sharp/h.js";
import { H3IconLight as H3IconLightSharpDuotone, H3IconRegular as H3IconRegularSharpDuotone, H3IconSolid as H3IconSolidSharpDuotone, H3IconThin as H3IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": H3IconLightClassic,
    "regular": H3IconRegularClassic,
    "solid": H3IconSolidClassic,
    "thin": H3IconThinClassic,
  },
  "duotone": {
    "default": H3IconDefaultDuotone,
    "light": H3IconLightDuotone,
    "regular": H3IconRegularDuotone,
    "thin": H3IconThinDuotone,
  },
  "sharp": {
    "light": H3IconLightSharp,
    "regular": H3IconRegularSharp,
    "solid": H3IconSolidSharp,
    "thin": H3IconThinSharp,
  },
  "sharp-duotone": {
    "light": H3IconLightSharpDuotone,
    "regular": H3IconRegularSharpDuotone,
    "solid": H3IconSolidSharpDuotone,
    "thin": H3IconThinSharpDuotone,
  },
};

export const H3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
