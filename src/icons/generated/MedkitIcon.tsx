import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MedkitIconLight as MedkitIconLightClassic, MedkitIconRegular as MedkitIconRegularClassic, MedkitIconSolid as MedkitIconSolidClassic, MedkitIconThin as MedkitIconThinClassic } from "../static/classic/m.js";
import { MedkitIconDefault as MedkitIconDefaultDuotone, MedkitIconLight as MedkitIconLightDuotone, MedkitIconRegular as MedkitIconRegularDuotone, MedkitIconThin as MedkitIconThinDuotone } from "../static/duotone/m.js";
import { MedkitIconLight as MedkitIconLightSharp, MedkitIconRegular as MedkitIconRegularSharp, MedkitIconSolid as MedkitIconSolidSharp, MedkitIconThin as MedkitIconThinSharp } from "../static/sharp/m.js";
import { MedkitIconLight as MedkitIconLightSharpDuotone, MedkitIconRegular as MedkitIconRegularSharpDuotone, MedkitIconSolid as MedkitIconSolidSharpDuotone, MedkitIconThin as MedkitIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MedkitIconLightClassic,
    "regular": MedkitIconRegularClassic,
    "solid": MedkitIconSolidClassic,
    "thin": MedkitIconThinClassic,
  },
  "duotone": {
    "default": MedkitIconDefaultDuotone,
    "light": MedkitIconLightDuotone,
    "regular": MedkitIconRegularDuotone,
    "thin": MedkitIconThinDuotone,
  },
  "sharp": {
    "light": MedkitIconLightSharp,
    "regular": MedkitIconRegularSharp,
    "solid": MedkitIconSolidSharp,
    "thin": MedkitIconThinSharp,
  },
  "sharp-duotone": {
    "light": MedkitIconLightSharpDuotone,
    "regular": MedkitIconRegularSharpDuotone,
    "solid": MedkitIconSolidSharpDuotone,
    "thin": MedkitIconThinSharpDuotone,
  },
};

export const MedkitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
