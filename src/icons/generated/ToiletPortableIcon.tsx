import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletPortableIconLight as ToiletPortableIconLightClassic, ToiletPortableIconRegular as ToiletPortableIconRegularClassic, ToiletPortableIconSolid as ToiletPortableIconSolidClassic, ToiletPortableIconThin as ToiletPortableIconThinClassic } from "../static/classic/t.js";
import { ToiletPortableIconDefault as ToiletPortableIconDefaultDuotone, ToiletPortableIconLight as ToiletPortableIconLightDuotone, ToiletPortableIconRegular as ToiletPortableIconRegularDuotone, ToiletPortableIconThin as ToiletPortableIconThinDuotone } from "../static/duotone/t.js";
import { ToiletPortableIconLight as ToiletPortableIconLightSharp, ToiletPortableIconRegular as ToiletPortableIconRegularSharp, ToiletPortableIconSolid as ToiletPortableIconSolidSharp, ToiletPortableIconThin as ToiletPortableIconThinSharp } from "../static/sharp/t.js";
import { ToiletPortableIconLight as ToiletPortableIconLightSharpDuotone, ToiletPortableIconRegular as ToiletPortableIconRegularSharpDuotone, ToiletPortableIconSolid as ToiletPortableIconSolidSharpDuotone, ToiletPortableIconThin as ToiletPortableIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletPortableIconLightClassic,
    "regular": ToiletPortableIconRegularClassic,
    "solid": ToiletPortableIconSolidClassic,
    "thin": ToiletPortableIconThinClassic,
  },
  "duotone": {
    "default": ToiletPortableIconDefaultDuotone,
    "light": ToiletPortableIconLightDuotone,
    "regular": ToiletPortableIconRegularDuotone,
    "thin": ToiletPortableIconThinDuotone,
  },
  "sharp": {
    "light": ToiletPortableIconLightSharp,
    "regular": ToiletPortableIconRegularSharp,
    "solid": ToiletPortableIconSolidSharp,
    "thin": ToiletPortableIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletPortableIconLightSharpDuotone,
    "regular": ToiletPortableIconRegularSharpDuotone,
    "solid": ToiletPortableIconSolidSharpDuotone,
    "thin": ToiletPortableIconThinSharpDuotone,
  },
};

export const ToiletPortableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
