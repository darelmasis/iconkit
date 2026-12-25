import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TriangleInstrumentIconLight as TriangleInstrumentIconLightClassic, TriangleInstrumentIconRegular as TriangleInstrumentIconRegularClassic, TriangleInstrumentIconSolid as TriangleInstrumentIconSolidClassic, TriangleInstrumentIconThin as TriangleInstrumentIconThinClassic } from "../static/classic/t.js";
import { TriangleInstrumentIconDefault as TriangleInstrumentIconDefaultDuotone, TriangleInstrumentIconLight as TriangleInstrumentIconLightDuotone, TriangleInstrumentIconRegular as TriangleInstrumentIconRegularDuotone, TriangleInstrumentIconThin as TriangleInstrumentIconThinDuotone } from "../static/duotone/t.js";
import { TriangleInstrumentIconLight as TriangleInstrumentIconLightSharp, TriangleInstrumentIconRegular as TriangleInstrumentIconRegularSharp, TriangleInstrumentIconSolid as TriangleInstrumentIconSolidSharp, TriangleInstrumentIconThin as TriangleInstrumentIconThinSharp } from "../static/sharp/t.js";
import { TriangleInstrumentIconLight as TriangleInstrumentIconLightSharpDuotone, TriangleInstrumentIconRegular as TriangleInstrumentIconRegularSharpDuotone, TriangleInstrumentIconSolid as TriangleInstrumentIconSolidSharpDuotone, TriangleInstrumentIconThin as TriangleInstrumentIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TriangleInstrumentIconLightClassic,
    "regular": TriangleInstrumentIconRegularClassic,
    "solid": TriangleInstrumentIconSolidClassic,
    "thin": TriangleInstrumentIconThinClassic,
  },
  "duotone": {
    "default": TriangleInstrumentIconDefaultDuotone,
    "light": TriangleInstrumentIconLightDuotone,
    "regular": TriangleInstrumentIconRegularDuotone,
    "thin": TriangleInstrumentIconThinDuotone,
  },
  "sharp": {
    "light": TriangleInstrumentIconLightSharp,
    "regular": TriangleInstrumentIconRegularSharp,
    "solid": TriangleInstrumentIconSolidSharp,
    "thin": TriangleInstrumentIconThinSharp,
  },
  "sharp-duotone": {
    "light": TriangleInstrumentIconLightSharpDuotone,
    "regular": TriangleInstrumentIconRegularSharpDuotone,
    "solid": TriangleInstrumentIconSolidSharpDuotone,
    "thin": TriangleInstrumentIconThinSharpDuotone,
  },
};

export const TriangleInstrumentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
