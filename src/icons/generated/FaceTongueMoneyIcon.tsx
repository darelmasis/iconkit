import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceTongueMoneyIconLight as FaceTongueMoneyIconLightClassic, FaceTongueMoneyIconRegular as FaceTongueMoneyIconRegularClassic, FaceTongueMoneyIconSolid as FaceTongueMoneyIconSolidClassic, FaceTongueMoneyIconThin as FaceTongueMoneyIconThinClassic } from "../static/classic/f.js";
import { FaceTongueMoneyIconDefault as FaceTongueMoneyIconDefaultDuotone, FaceTongueMoneyIconLight as FaceTongueMoneyIconLightDuotone, FaceTongueMoneyIconRegular as FaceTongueMoneyIconRegularDuotone, FaceTongueMoneyIconThin as FaceTongueMoneyIconThinDuotone } from "../static/duotone/f.js";
import { FaceTongueMoneyIconLight as FaceTongueMoneyIconLightSharp, FaceTongueMoneyIconRegular as FaceTongueMoneyIconRegularSharp, FaceTongueMoneyIconSolid as FaceTongueMoneyIconSolidSharp, FaceTongueMoneyIconThin as FaceTongueMoneyIconThinSharp } from "../static/sharp/f.js";
import { FaceTongueMoneyIconLight as FaceTongueMoneyIconLightSharpDuotone, FaceTongueMoneyIconRegular as FaceTongueMoneyIconRegularSharpDuotone, FaceTongueMoneyIconSolid as FaceTongueMoneyIconSolidSharpDuotone, FaceTongueMoneyIconThin as FaceTongueMoneyIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceTongueMoneyIconLightClassic,
    "regular": FaceTongueMoneyIconRegularClassic,
    "solid": FaceTongueMoneyIconSolidClassic,
    "thin": FaceTongueMoneyIconThinClassic,
  },
  "duotone": {
    "default": FaceTongueMoneyIconDefaultDuotone,
    "light": FaceTongueMoneyIconLightDuotone,
    "regular": FaceTongueMoneyIconRegularDuotone,
    "thin": FaceTongueMoneyIconThinDuotone,
  },
  "sharp": {
    "light": FaceTongueMoneyIconLightSharp,
    "regular": FaceTongueMoneyIconRegularSharp,
    "solid": FaceTongueMoneyIconSolidSharp,
    "thin": FaceTongueMoneyIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceTongueMoneyIconLightSharpDuotone,
    "regular": FaceTongueMoneyIconRegularSharpDuotone,
    "solid": FaceTongueMoneyIconSolidSharpDuotone,
    "thin": FaceTongueMoneyIconThinSharpDuotone,
  },
};

export const FaceTongueMoneyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
