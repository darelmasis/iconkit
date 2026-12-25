import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TransmissionIconLight as TransmissionIconLightClassic, TransmissionIconRegular as TransmissionIconRegularClassic, TransmissionIconSolid as TransmissionIconSolidClassic, TransmissionIconThin as TransmissionIconThinClassic } from "../static/classic/t.js";
import { TransmissionIconDefault as TransmissionIconDefaultDuotone, TransmissionIconLight as TransmissionIconLightDuotone, TransmissionIconRegular as TransmissionIconRegularDuotone, TransmissionIconThin as TransmissionIconThinDuotone } from "../static/duotone/t.js";
import { TransmissionIconLight as TransmissionIconLightSharp, TransmissionIconRegular as TransmissionIconRegularSharp, TransmissionIconSolid as TransmissionIconSolidSharp, TransmissionIconThin as TransmissionIconThinSharp } from "../static/sharp/t.js";
import { TransmissionIconLight as TransmissionIconLightSharpDuotone, TransmissionIconRegular as TransmissionIconRegularSharpDuotone, TransmissionIconSolid as TransmissionIconSolidSharpDuotone, TransmissionIconThin as TransmissionIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TransmissionIconLightClassic,
    "regular": TransmissionIconRegularClassic,
    "solid": TransmissionIconSolidClassic,
    "thin": TransmissionIconThinClassic,
  },
  "duotone": {
    "default": TransmissionIconDefaultDuotone,
    "light": TransmissionIconLightDuotone,
    "regular": TransmissionIconRegularDuotone,
    "thin": TransmissionIconThinDuotone,
  },
  "sharp": {
    "light": TransmissionIconLightSharp,
    "regular": TransmissionIconRegularSharp,
    "solid": TransmissionIconSolidSharp,
    "thin": TransmissionIconThinSharp,
  },
  "sharp-duotone": {
    "light": TransmissionIconLightSharpDuotone,
    "regular": TransmissionIconRegularSharpDuotone,
    "solid": TransmissionIconSolidSharpDuotone,
    "thin": TransmissionIconThinSharpDuotone,
  },
};

export const TransmissionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
