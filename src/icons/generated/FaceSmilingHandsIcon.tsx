import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmilingHandsIconLight as FaceSmilingHandsIconLightClassic, FaceSmilingHandsIconRegular as FaceSmilingHandsIconRegularClassic, FaceSmilingHandsIconSolid as FaceSmilingHandsIconSolidClassic, FaceSmilingHandsIconThin as FaceSmilingHandsIconThinClassic } from "../static/classic/f.js";
import { FaceSmilingHandsIconDefault as FaceSmilingHandsIconDefaultDuotone, FaceSmilingHandsIconLight as FaceSmilingHandsIconLightDuotone, FaceSmilingHandsIconRegular as FaceSmilingHandsIconRegularDuotone, FaceSmilingHandsIconThin as FaceSmilingHandsIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmilingHandsIconLight as FaceSmilingHandsIconLightSharp, FaceSmilingHandsIconRegular as FaceSmilingHandsIconRegularSharp, FaceSmilingHandsIconSolid as FaceSmilingHandsIconSolidSharp, FaceSmilingHandsIconThin as FaceSmilingHandsIconThinSharp } from "../static/sharp/f.js";
import { FaceSmilingHandsIconLight as FaceSmilingHandsIconLightSharpDuotone, FaceSmilingHandsIconRegular as FaceSmilingHandsIconRegularSharpDuotone, FaceSmilingHandsIconSolid as FaceSmilingHandsIconSolidSharpDuotone, FaceSmilingHandsIconThin as FaceSmilingHandsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmilingHandsIconLightClassic,
    "regular": FaceSmilingHandsIconRegularClassic,
    "solid": FaceSmilingHandsIconSolidClassic,
    "thin": FaceSmilingHandsIconThinClassic,
  },
  "duotone": {
    "default": FaceSmilingHandsIconDefaultDuotone,
    "light": FaceSmilingHandsIconLightDuotone,
    "regular": FaceSmilingHandsIconRegularDuotone,
    "thin": FaceSmilingHandsIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmilingHandsIconLightSharp,
    "regular": FaceSmilingHandsIconRegularSharp,
    "solid": FaceSmilingHandsIconSolidSharp,
    "thin": FaceSmilingHandsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmilingHandsIconLightSharpDuotone,
    "regular": FaceSmilingHandsIconRegularSharpDuotone,
    "solid": FaceSmilingHandsIconSolidSharpDuotone,
    "thin": FaceSmilingHandsIconThinSharpDuotone,
  },
};

export const FaceSmilingHandsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
