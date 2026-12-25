import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckContainerEmptyIconLight as TruckContainerEmptyIconLightClassic, TruckContainerEmptyIconRegular as TruckContainerEmptyIconRegularClassic, TruckContainerEmptyIconSolid as TruckContainerEmptyIconSolidClassic, TruckContainerEmptyIconThin as TruckContainerEmptyIconThinClassic } from "../static/classic/t.js";
import { TruckContainerEmptyIconDefault as TruckContainerEmptyIconDefaultDuotone, TruckContainerEmptyIconLight as TruckContainerEmptyIconLightDuotone, TruckContainerEmptyIconRegular as TruckContainerEmptyIconRegularDuotone, TruckContainerEmptyIconThin as TruckContainerEmptyIconThinDuotone } from "../static/duotone/t.js";
import { TruckContainerEmptyIconLight as TruckContainerEmptyIconLightSharp, TruckContainerEmptyIconRegular as TruckContainerEmptyIconRegularSharp, TruckContainerEmptyIconSolid as TruckContainerEmptyIconSolidSharp, TruckContainerEmptyIconThin as TruckContainerEmptyIconThinSharp } from "../static/sharp/t.js";
import { TruckContainerEmptyIconLight as TruckContainerEmptyIconLightSharpDuotone, TruckContainerEmptyIconRegular as TruckContainerEmptyIconRegularSharpDuotone, TruckContainerEmptyIconSolid as TruckContainerEmptyIconSolidSharpDuotone, TruckContainerEmptyIconThin as TruckContainerEmptyIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckContainerEmptyIconLightClassic,
    "regular": TruckContainerEmptyIconRegularClassic,
    "solid": TruckContainerEmptyIconSolidClassic,
    "thin": TruckContainerEmptyIconThinClassic,
  },
  "duotone": {
    "default": TruckContainerEmptyIconDefaultDuotone,
    "light": TruckContainerEmptyIconLightDuotone,
    "regular": TruckContainerEmptyIconRegularDuotone,
    "thin": TruckContainerEmptyIconThinDuotone,
  },
  "sharp": {
    "light": TruckContainerEmptyIconLightSharp,
    "regular": TruckContainerEmptyIconRegularSharp,
    "solid": TruckContainerEmptyIconSolidSharp,
    "thin": TruckContainerEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckContainerEmptyIconLightSharpDuotone,
    "regular": TruckContainerEmptyIconRegularSharpDuotone,
    "solid": TruckContainerEmptyIconSolidSharpDuotone,
    "thin": TruckContainerEmptyIconThinSharpDuotone,
  },
};

export const TruckContainerEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
