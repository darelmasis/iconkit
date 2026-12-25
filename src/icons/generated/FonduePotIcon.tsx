import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FonduePotIconLight as FonduePotIconLightClassic, FonduePotIconRegular as FonduePotIconRegularClassic, FonduePotIconSolid as FonduePotIconSolidClassic, FonduePotIconThin as FonduePotIconThinClassic } from "../static/classic/f.js";
import { FonduePotIconDefault as FonduePotIconDefaultDuotone, FonduePotIconLight as FonduePotIconLightDuotone, FonduePotIconRegular as FonduePotIconRegularDuotone, FonduePotIconThin as FonduePotIconThinDuotone } from "../static/duotone/f.js";
import { FonduePotIconLight as FonduePotIconLightSharp, FonduePotIconRegular as FonduePotIconRegularSharp, FonduePotIconSolid as FonduePotIconSolidSharp, FonduePotIconThin as FonduePotIconThinSharp } from "../static/sharp/f.js";
import { FonduePotIconLight as FonduePotIconLightSharpDuotone, FonduePotIconRegular as FonduePotIconRegularSharpDuotone, FonduePotIconSolid as FonduePotIconSolidSharpDuotone, FonduePotIconThin as FonduePotIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FonduePotIconLightClassic,
    "regular": FonduePotIconRegularClassic,
    "solid": FonduePotIconSolidClassic,
    "thin": FonduePotIconThinClassic,
  },
  "duotone": {
    "default": FonduePotIconDefaultDuotone,
    "light": FonduePotIconLightDuotone,
    "regular": FonduePotIconRegularDuotone,
    "thin": FonduePotIconThinDuotone,
  },
  "sharp": {
    "light": FonduePotIconLightSharp,
    "regular": FonduePotIconRegularSharp,
    "solid": FonduePotIconSolidSharp,
    "thin": FonduePotIconThinSharp,
  },
  "sharp-duotone": {
    "light": FonduePotIconLightSharpDuotone,
    "regular": FonduePotIconRegularSharpDuotone,
    "solid": FonduePotIconSolidSharpDuotone,
    "thin": FonduePotIconThinSharpDuotone,
  },
};

export const FonduePotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
