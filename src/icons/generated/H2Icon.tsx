import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { H2IconLight as H2IconLightClassic, H2IconRegular as H2IconRegularClassic, H2IconSolid as H2IconSolidClassic, H2IconThin as H2IconThinClassic } from "../static/classic/h.js";
import { H2IconDefault as H2IconDefaultDuotone, H2IconLight as H2IconLightDuotone, H2IconRegular as H2IconRegularDuotone, H2IconThin as H2IconThinDuotone } from "../static/duotone/h.js";
import { H2IconLight as H2IconLightSharp, H2IconRegular as H2IconRegularSharp, H2IconSolid as H2IconSolidSharp, H2IconThin as H2IconThinSharp } from "../static/sharp/h.js";
import { H2IconLight as H2IconLightSharpDuotone, H2IconRegular as H2IconRegularSharpDuotone, H2IconSolid as H2IconSolidSharpDuotone, H2IconThin as H2IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": H2IconLightClassic,
    "regular": H2IconRegularClassic,
    "solid": H2IconSolidClassic,
    "thin": H2IconThinClassic,
  },
  "duotone": {
    "default": H2IconDefaultDuotone,
    "light": H2IconLightDuotone,
    "regular": H2IconRegularDuotone,
    "thin": H2IconThinDuotone,
  },
  "sharp": {
    "light": H2IconLightSharp,
    "regular": H2IconRegularSharp,
    "solid": H2IconSolidSharp,
    "thin": H2IconThinSharp,
  },
  "sharp-duotone": {
    "light": H2IconLightSharpDuotone,
    "regular": H2IconRegularSharpDuotone,
    "solid": H2IconSolidSharpDuotone,
    "thin": H2IconThinSharpDuotone,
  },
};

export const H2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
