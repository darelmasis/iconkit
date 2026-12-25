import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleHdrIconLight as RectangleHdrIconLightClassic, RectangleHdrIconRegular as RectangleHdrIconRegularClassic, RectangleHdrIconSolid as RectangleHdrIconSolidClassic, RectangleHdrIconThin as RectangleHdrIconThinClassic } from "../static/classic/r.js";
import { RectangleHdrIconDefault as RectangleHdrIconDefaultDuotone, RectangleHdrIconLight as RectangleHdrIconLightDuotone, RectangleHdrIconRegular as RectangleHdrIconRegularDuotone, RectangleHdrIconThin as RectangleHdrIconThinDuotone } from "../static/duotone/r.js";
import { RectangleHdrIconLight as RectangleHdrIconLightSharp, RectangleHdrIconRegular as RectangleHdrIconRegularSharp, RectangleHdrIconSolid as RectangleHdrIconSolidSharp, RectangleHdrIconThin as RectangleHdrIconThinSharp } from "../static/sharp/r.js";
import { RectangleHdrIconLight as RectangleHdrIconLightSharpDuotone, RectangleHdrIconRegular as RectangleHdrIconRegularSharpDuotone, RectangleHdrIconSolid as RectangleHdrIconSolidSharpDuotone, RectangleHdrIconThin as RectangleHdrIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleHdrIconLightClassic,
    "regular": RectangleHdrIconRegularClassic,
    "solid": RectangleHdrIconSolidClassic,
    "thin": RectangleHdrIconThinClassic,
  },
  "duotone": {
    "default": RectangleHdrIconDefaultDuotone,
    "light": RectangleHdrIconLightDuotone,
    "regular": RectangleHdrIconRegularDuotone,
    "thin": RectangleHdrIconThinDuotone,
  },
  "sharp": {
    "light": RectangleHdrIconLightSharp,
    "regular": RectangleHdrIconRegularSharp,
    "solid": RectangleHdrIconSolidSharp,
    "thin": RectangleHdrIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleHdrIconLightSharpDuotone,
    "regular": RectangleHdrIconRegularSharpDuotone,
    "solid": RectangleHdrIconSolidSharpDuotone,
    "thin": RectangleHdrIconThinSharpDuotone,
  },
};

export const RectangleHdrIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
