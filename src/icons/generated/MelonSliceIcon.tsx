import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MelonSliceIconLight as MelonSliceIconLightClassic, MelonSliceIconRegular as MelonSliceIconRegularClassic, MelonSliceIconSolid as MelonSliceIconSolidClassic, MelonSliceIconThin as MelonSliceIconThinClassic } from "../static/classic/m.js";
import { MelonSliceIconDefault as MelonSliceIconDefaultDuotone, MelonSliceIconLight as MelonSliceIconLightDuotone, MelonSliceIconRegular as MelonSliceIconRegularDuotone, MelonSliceIconThin as MelonSliceIconThinDuotone } from "../static/duotone/m.js";
import { MelonSliceIconLight as MelonSliceIconLightSharp, MelonSliceIconRegular as MelonSliceIconRegularSharp, MelonSliceIconSolid as MelonSliceIconSolidSharp, MelonSliceIconThin as MelonSliceIconThinSharp } from "../static/sharp/m.js";
import { MelonSliceIconLight as MelonSliceIconLightSharpDuotone, MelonSliceIconRegular as MelonSliceIconRegularSharpDuotone, MelonSliceIconSolid as MelonSliceIconSolidSharpDuotone, MelonSliceIconThin as MelonSliceIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MelonSliceIconLightClassic,
    "regular": MelonSliceIconRegularClassic,
    "solid": MelonSliceIconSolidClassic,
    "thin": MelonSliceIconThinClassic,
  },
  "duotone": {
    "default": MelonSliceIconDefaultDuotone,
    "light": MelonSliceIconLightDuotone,
    "regular": MelonSliceIconRegularDuotone,
    "thin": MelonSliceIconThinDuotone,
  },
  "sharp": {
    "light": MelonSliceIconLightSharp,
    "regular": MelonSliceIconRegularSharp,
    "solid": MelonSliceIconSolidSharp,
    "thin": MelonSliceIconThinSharp,
  },
  "sharp-duotone": {
    "light": MelonSliceIconLightSharpDuotone,
    "regular": MelonSliceIconRegularSharpDuotone,
    "solid": MelonSliceIconSolidSharpDuotone,
    "thin": MelonSliceIconThinSharpDuotone,
  },
};

export const MelonSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
