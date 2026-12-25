import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaxIconLight as FaxIconLightClassic, FaxIconRegular as FaxIconRegularClassic, FaxIconSolid as FaxIconSolidClassic, FaxIconThin as FaxIconThinClassic } from "../static/classic/f.js";
import { FaxIconDefault as FaxIconDefaultDuotone, FaxIconLight as FaxIconLightDuotone, FaxIconRegular as FaxIconRegularDuotone, FaxIconThin as FaxIconThinDuotone } from "../static/duotone/f.js";
import { FaxIconLight as FaxIconLightSharp, FaxIconRegular as FaxIconRegularSharp, FaxIconSolid as FaxIconSolidSharp, FaxIconThin as FaxIconThinSharp } from "../static/sharp/f.js";
import { FaxIconLight as FaxIconLightSharpDuotone, FaxIconRegular as FaxIconRegularSharpDuotone, FaxIconSolid as FaxIconSolidSharpDuotone, FaxIconThin as FaxIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaxIconLightClassic,
    "regular": FaxIconRegularClassic,
    "solid": FaxIconSolidClassic,
    "thin": FaxIconThinClassic,
  },
  "duotone": {
    "default": FaxIconDefaultDuotone,
    "light": FaxIconLightDuotone,
    "regular": FaxIconRegularDuotone,
    "thin": FaxIconThinDuotone,
  },
  "sharp": {
    "light": FaxIconLightSharp,
    "regular": FaxIconRegularSharp,
    "solid": FaxIconSolidSharp,
    "thin": FaxIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaxIconLightSharpDuotone,
    "regular": FaxIconRegularSharpDuotone,
    "solid": FaxIconSolidSharpDuotone,
    "thin": FaxIconThinSharpDuotone,
  },
};

export const FaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
