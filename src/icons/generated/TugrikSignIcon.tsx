import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TugrikSignIconLight as TugrikSignIconLightClassic, TugrikSignIconRegular as TugrikSignIconRegularClassic, TugrikSignIconSolid as TugrikSignIconSolidClassic, TugrikSignIconThin as TugrikSignIconThinClassic } from "../static/classic/t.js";
import { TugrikSignIconDefault as TugrikSignIconDefaultDuotone, TugrikSignIconLight as TugrikSignIconLightDuotone, TugrikSignIconRegular as TugrikSignIconRegularDuotone, TugrikSignIconThin as TugrikSignIconThinDuotone } from "../static/duotone/t.js";
import { TugrikSignIconLight as TugrikSignIconLightSharp, TugrikSignIconRegular as TugrikSignIconRegularSharp, TugrikSignIconSolid as TugrikSignIconSolidSharp, TugrikSignIconThin as TugrikSignIconThinSharp } from "../static/sharp/t.js";
import { TugrikSignIconLight as TugrikSignIconLightSharpDuotone, TugrikSignIconRegular as TugrikSignIconRegularSharpDuotone, TugrikSignIconSolid as TugrikSignIconSolidSharpDuotone, TugrikSignIconThin as TugrikSignIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TugrikSignIconLightClassic,
    "regular": TugrikSignIconRegularClassic,
    "solid": TugrikSignIconSolidClassic,
    "thin": TugrikSignIconThinClassic,
  },
  "duotone": {
    "default": TugrikSignIconDefaultDuotone,
    "light": TugrikSignIconLightDuotone,
    "regular": TugrikSignIconRegularDuotone,
    "thin": TugrikSignIconThinDuotone,
  },
  "sharp": {
    "light": TugrikSignIconLightSharp,
    "regular": TugrikSignIconRegularSharp,
    "solid": TugrikSignIconSolidSharp,
    "thin": TugrikSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": TugrikSignIconLightSharpDuotone,
    "regular": TugrikSignIconRegularSharpDuotone,
    "solid": TugrikSignIconSolidSharpDuotone,
    "thin": TugrikSignIconThinSharpDuotone,
  },
};

export const TugrikSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
