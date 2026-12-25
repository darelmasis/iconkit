import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletsPortableIconLight as ToiletsPortableIconLightClassic, ToiletsPortableIconRegular as ToiletsPortableIconRegularClassic, ToiletsPortableIconSolid as ToiletsPortableIconSolidClassic, ToiletsPortableIconThin as ToiletsPortableIconThinClassic } from "../static/classic/t.js";
import { ToiletsPortableIconDefault as ToiletsPortableIconDefaultDuotone, ToiletsPortableIconLight as ToiletsPortableIconLightDuotone, ToiletsPortableIconRegular as ToiletsPortableIconRegularDuotone, ToiletsPortableIconThin as ToiletsPortableIconThinDuotone } from "../static/duotone/t.js";
import { ToiletsPortableIconLight as ToiletsPortableIconLightSharp, ToiletsPortableIconRegular as ToiletsPortableIconRegularSharp, ToiletsPortableIconSolid as ToiletsPortableIconSolidSharp, ToiletsPortableIconThin as ToiletsPortableIconThinSharp } from "../static/sharp/t.js";
import { ToiletsPortableIconLight as ToiletsPortableIconLightSharpDuotone, ToiletsPortableIconRegular as ToiletsPortableIconRegularSharpDuotone, ToiletsPortableIconSolid as ToiletsPortableIconSolidSharpDuotone, ToiletsPortableIconThin as ToiletsPortableIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletsPortableIconLightClassic,
    "regular": ToiletsPortableIconRegularClassic,
    "solid": ToiletsPortableIconSolidClassic,
    "thin": ToiletsPortableIconThinClassic,
  },
  "duotone": {
    "default": ToiletsPortableIconDefaultDuotone,
    "light": ToiletsPortableIconLightDuotone,
    "regular": ToiletsPortableIconRegularDuotone,
    "thin": ToiletsPortableIconThinDuotone,
  },
  "sharp": {
    "light": ToiletsPortableIconLightSharp,
    "regular": ToiletsPortableIconRegularSharp,
    "solid": ToiletsPortableIconSolidSharp,
    "thin": ToiletsPortableIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletsPortableIconLightSharpDuotone,
    "regular": ToiletsPortableIconRegularSharpDuotone,
    "solid": ToiletsPortableIconSolidSharpDuotone,
    "thin": ToiletsPortableIconThinSharpDuotone,
  },
};

export const ToiletsPortableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
