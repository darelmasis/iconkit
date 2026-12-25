import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VestPatchesIconLight as VestPatchesIconLightClassic, VestPatchesIconRegular as VestPatchesIconRegularClassic, VestPatchesIconSolid as VestPatchesIconSolidClassic, VestPatchesIconThin as VestPatchesIconThinClassic } from "../static/classic/v.js";
import { VestPatchesIconDefault as VestPatchesIconDefaultDuotone, VestPatchesIconLight as VestPatchesIconLightDuotone, VestPatchesIconRegular as VestPatchesIconRegularDuotone, VestPatchesIconThin as VestPatchesIconThinDuotone } from "../static/duotone/v.js";
import { VestPatchesIconLight as VestPatchesIconLightSharp, VestPatchesIconRegular as VestPatchesIconRegularSharp, VestPatchesIconSolid as VestPatchesIconSolidSharp, VestPatchesIconThin as VestPatchesIconThinSharp } from "../static/sharp/v.js";
import { VestPatchesIconLight as VestPatchesIconLightSharpDuotone, VestPatchesIconRegular as VestPatchesIconRegularSharpDuotone, VestPatchesIconSolid as VestPatchesIconSolidSharpDuotone, VestPatchesIconThin as VestPatchesIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VestPatchesIconLightClassic,
    "regular": VestPatchesIconRegularClassic,
    "solid": VestPatchesIconSolidClassic,
    "thin": VestPatchesIconThinClassic,
  },
  "duotone": {
    "default": VestPatchesIconDefaultDuotone,
    "light": VestPatchesIconLightDuotone,
    "regular": VestPatchesIconRegularDuotone,
    "thin": VestPatchesIconThinDuotone,
  },
  "sharp": {
    "light": VestPatchesIconLightSharp,
    "regular": VestPatchesIconRegularSharp,
    "solid": VestPatchesIconSolidSharp,
    "thin": VestPatchesIconThinSharp,
  },
  "sharp-duotone": {
    "light": VestPatchesIconLightSharpDuotone,
    "regular": VestPatchesIconRegularSharpDuotone,
    "solid": VestPatchesIconSolidSharpDuotone,
    "thin": VestPatchesIconThinSharpDuotone,
  },
};

export const VestPatchesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
