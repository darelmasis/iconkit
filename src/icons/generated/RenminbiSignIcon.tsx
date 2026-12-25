import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RenminbiSignIconLight as RenminbiSignIconLightClassic, RenminbiSignIconRegular as RenminbiSignIconRegularClassic, RenminbiSignIconSolid as RenminbiSignIconSolidClassic, RenminbiSignIconThin as RenminbiSignIconThinClassic } from "../static/classic/r.js";
import { RenminbiSignIconDefault as RenminbiSignIconDefaultDuotone, RenminbiSignIconLight as RenminbiSignIconLightDuotone, RenminbiSignIconRegular as RenminbiSignIconRegularDuotone, RenminbiSignIconThin as RenminbiSignIconThinDuotone } from "../static/duotone/r.js";
import { RenminbiSignIconLight as RenminbiSignIconLightSharp, RenminbiSignIconRegular as RenminbiSignIconRegularSharp, RenminbiSignIconSolid as RenminbiSignIconSolidSharp, RenminbiSignIconThin as RenminbiSignIconThinSharp } from "../static/sharp/r.js";
import { RenminbiSignIconLight as RenminbiSignIconLightSharpDuotone, RenminbiSignIconRegular as RenminbiSignIconRegularSharpDuotone, RenminbiSignIconSolid as RenminbiSignIconSolidSharpDuotone, RenminbiSignIconThin as RenminbiSignIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RenminbiSignIconLightClassic,
    "regular": RenminbiSignIconRegularClassic,
    "solid": RenminbiSignIconSolidClassic,
    "thin": RenminbiSignIconThinClassic,
  },
  "duotone": {
    "default": RenminbiSignIconDefaultDuotone,
    "light": RenminbiSignIconLightDuotone,
    "regular": RenminbiSignIconRegularDuotone,
    "thin": RenminbiSignIconThinDuotone,
  },
  "sharp": {
    "light": RenminbiSignIconLightSharp,
    "regular": RenminbiSignIconRegularSharp,
    "solid": RenminbiSignIconSolidSharp,
    "thin": RenminbiSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": RenminbiSignIconLightSharpDuotone,
    "regular": RenminbiSignIconRegularSharpDuotone,
    "solid": RenminbiSignIconSolidSharpDuotone,
    "thin": RenminbiSignIconThinSharpDuotone,
  },
};

export const RenminbiSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
