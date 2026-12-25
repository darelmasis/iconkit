import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Transporter4IconLight as Transporter4IconLightClassic, Transporter4IconRegular as Transporter4IconRegularClassic, Transporter4IconSolid as Transporter4IconSolidClassic, Transporter4IconThin as Transporter4IconThinClassic } from "../static/classic/t.js";
import { Transporter4IconDefault as Transporter4IconDefaultDuotone, Transporter4IconLight as Transporter4IconLightDuotone, Transporter4IconRegular as Transporter4IconRegularDuotone, Transporter4IconThin as Transporter4IconThinDuotone } from "../static/duotone/t.js";
import { Transporter4IconLight as Transporter4IconLightSharp, Transporter4IconRegular as Transporter4IconRegularSharp, Transporter4IconSolid as Transporter4IconSolidSharp, Transporter4IconThin as Transporter4IconThinSharp } from "../static/sharp/t.js";
import { Transporter4IconLight as Transporter4IconLightSharpDuotone, Transporter4IconRegular as Transporter4IconRegularSharpDuotone, Transporter4IconSolid as Transporter4IconSolidSharpDuotone, Transporter4IconThin as Transporter4IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Transporter4IconLightClassic,
    "regular": Transporter4IconRegularClassic,
    "solid": Transporter4IconSolidClassic,
    "thin": Transporter4IconThinClassic,
  },
  "duotone": {
    "default": Transporter4IconDefaultDuotone,
    "light": Transporter4IconLightDuotone,
    "regular": Transporter4IconRegularDuotone,
    "thin": Transporter4IconThinDuotone,
  },
  "sharp": {
    "light": Transporter4IconLightSharp,
    "regular": Transporter4IconRegularSharp,
    "solid": Transporter4IconSolidSharp,
    "thin": Transporter4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Transporter4IconLightSharpDuotone,
    "regular": Transporter4IconRegularSharpDuotone,
    "solid": Transporter4IconSolidSharpDuotone,
    "thin": Transporter4IconThinSharpDuotone,
  },
};

export const Transporter4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
