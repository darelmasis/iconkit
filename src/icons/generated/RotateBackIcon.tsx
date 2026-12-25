import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RotateBackIconLight as RotateBackIconLightClassic, RotateBackIconRegular as RotateBackIconRegularClassic, RotateBackIconSolid as RotateBackIconSolidClassic, RotateBackIconThin as RotateBackIconThinClassic } from "../static/classic/r.js";
import { RotateBackIconDefault as RotateBackIconDefaultDuotone, RotateBackIconLight as RotateBackIconLightDuotone, RotateBackIconRegular as RotateBackIconRegularDuotone, RotateBackIconThin as RotateBackIconThinDuotone } from "../static/duotone/r.js";
import { RotateBackIconLight as RotateBackIconLightSharp, RotateBackIconRegular as RotateBackIconRegularSharp, RotateBackIconSolid as RotateBackIconSolidSharp, RotateBackIconThin as RotateBackIconThinSharp } from "../static/sharp/r.js";
import { RotateBackIconLight as RotateBackIconLightSharpDuotone, RotateBackIconRegular as RotateBackIconRegularSharpDuotone, RotateBackIconSolid as RotateBackIconSolidSharpDuotone, RotateBackIconThin as RotateBackIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RotateBackIconLightClassic,
    "regular": RotateBackIconRegularClassic,
    "solid": RotateBackIconSolidClassic,
    "thin": RotateBackIconThinClassic,
  },
  "duotone": {
    "default": RotateBackIconDefaultDuotone,
    "light": RotateBackIconLightDuotone,
    "regular": RotateBackIconRegularDuotone,
    "thin": RotateBackIconThinDuotone,
  },
  "sharp": {
    "light": RotateBackIconLightSharp,
    "regular": RotateBackIconRegularSharp,
    "solid": RotateBackIconSolidSharp,
    "thin": RotateBackIconThinSharp,
  },
  "sharp-duotone": {
    "light": RotateBackIconLightSharpDuotone,
    "regular": RotateBackIconRegularSharpDuotone,
    "solid": RotateBackIconSolidSharpDuotone,
    "thin": RotateBackIconThinSharpDuotone,
  },
};

export const RotateBackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
