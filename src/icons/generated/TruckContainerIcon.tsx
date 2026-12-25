import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckContainerIconLight as TruckContainerIconLightClassic, TruckContainerIconRegular as TruckContainerIconRegularClassic, TruckContainerIconSolid as TruckContainerIconSolidClassic, TruckContainerIconThin as TruckContainerIconThinClassic } from "../static/classic/t.js";
import { TruckContainerIconDefault as TruckContainerIconDefaultDuotone, TruckContainerIconLight as TruckContainerIconLightDuotone, TruckContainerIconRegular as TruckContainerIconRegularDuotone, TruckContainerIconThin as TruckContainerIconThinDuotone } from "../static/duotone/t.js";
import { TruckContainerIconLight as TruckContainerIconLightSharp, TruckContainerIconRegular as TruckContainerIconRegularSharp, TruckContainerIconSolid as TruckContainerIconSolidSharp, TruckContainerIconThin as TruckContainerIconThinSharp } from "../static/sharp/t.js";
import { TruckContainerIconLight as TruckContainerIconLightSharpDuotone, TruckContainerIconRegular as TruckContainerIconRegularSharpDuotone, TruckContainerIconSolid as TruckContainerIconSolidSharpDuotone, TruckContainerIconThin as TruckContainerIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckContainerIconLightClassic,
    "regular": TruckContainerIconRegularClassic,
    "solid": TruckContainerIconSolidClassic,
    "thin": TruckContainerIconThinClassic,
  },
  "duotone": {
    "default": TruckContainerIconDefaultDuotone,
    "light": TruckContainerIconLightDuotone,
    "regular": TruckContainerIconRegularDuotone,
    "thin": TruckContainerIconThinDuotone,
  },
  "sharp": {
    "light": TruckContainerIconLightSharp,
    "regular": TruckContainerIconRegularSharp,
    "solid": TruckContainerIconSolidSharp,
    "thin": TruckContainerIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckContainerIconLightSharpDuotone,
    "regular": TruckContainerIconRegularSharpDuotone,
    "solid": TruckContainerIconSolidSharpDuotone,
    "thin": TruckContainerIconThinSharpDuotone,
  },
};

export const TruckContainerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
