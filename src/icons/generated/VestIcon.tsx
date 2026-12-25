import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VestIconLight as VestIconLightClassic, VestIconRegular as VestIconRegularClassic, VestIconSolid as VestIconSolidClassic, VestIconThin as VestIconThinClassic } from "../static/classic/v.js";
import { VestIconDefault as VestIconDefaultDuotone, VestIconLight as VestIconLightDuotone, VestIconRegular as VestIconRegularDuotone, VestIconThin as VestIconThinDuotone } from "../static/duotone/v.js";
import { VestIconLight as VestIconLightSharp, VestIconRegular as VestIconRegularSharp, VestIconSolid as VestIconSolidSharp, VestIconThin as VestIconThinSharp } from "../static/sharp/v.js";
import { VestIconLight as VestIconLightSharpDuotone, VestIconRegular as VestIconRegularSharpDuotone, VestIconSolid as VestIconSolidSharpDuotone, VestIconThin as VestIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VestIconLightClassic,
    "regular": VestIconRegularClassic,
    "solid": VestIconSolidClassic,
    "thin": VestIconThinClassic,
  },
  "duotone": {
    "default": VestIconDefaultDuotone,
    "light": VestIconLightDuotone,
    "regular": VestIconRegularDuotone,
    "thin": VestIconThinDuotone,
  },
  "sharp": {
    "light": VestIconLightSharp,
    "regular": VestIconRegularSharp,
    "solid": VestIconSolidSharp,
    "thin": VestIconThinSharp,
  },
  "sharp-duotone": {
    "light": VestIconLightSharpDuotone,
    "regular": VestIconRegularSharpDuotone,
    "solid": VestIconSolidSharpDuotone,
    "thin": VestIconThinSharpDuotone,
  },
};

export const VestIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
