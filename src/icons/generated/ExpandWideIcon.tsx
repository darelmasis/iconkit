import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExpandWideIconLight as ExpandWideIconLightClassic, ExpandWideIconRegular as ExpandWideIconRegularClassic, ExpandWideIconSolid as ExpandWideIconSolidClassic, ExpandWideIconThin as ExpandWideIconThinClassic } from "../static/classic/e.js";
import { ExpandWideIconDefault as ExpandWideIconDefaultDuotone, ExpandWideIconLight as ExpandWideIconLightDuotone, ExpandWideIconRegular as ExpandWideIconRegularDuotone, ExpandWideIconThin as ExpandWideIconThinDuotone } from "../static/duotone/e.js";
import { ExpandWideIconLight as ExpandWideIconLightSharp, ExpandWideIconRegular as ExpandWideIconRegularSharp, ExpandWideIconSolid as ExpandWideIconSolidSharp, ExpandWideIconThin as ExpandWideIconThinSharp } from "../static/sharp/e.js";
import { ExpandWideIconLight as ExpandWideIconLightSharpDuotone, ExpandWideIconRegular as ExpandWideIconRegularSharpDuotone, ExpandWideIconSolid as ExpandWideIconSolidSharpDuotone, ExpandWideIconThin as ExpandWideIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExpandWideIconLightClassic,
    "regular": ExpandWideIconRegularClassic,
    "solid": ExpandWideIconSolidClassic,
    "thin": ExpandWideIconThinClassic,
  },
  "duotone": {
    "default": ExpandWideIconDefaultDuotone,
    "light": ExpandWideIconLightDuotone,
    "regular": ExpandWideIconRegularDuotone,
    "thin": ExpandWideIconThinDuotone,
  },
  "sharp": {
    "light": ExpandWideIconLightSharp,
    "regular": ExpandWideIconRegularSharp,
    "solid": ExpandWideIconSolidSharp,
    "thin": ExpandWideIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExpandWideIconLightSharpDuotone,
    "regular": ExpandWideIconRegularSharpDuotone,
    "solid": ExpandWideIconSolidSharpDuotone,
    "thin": ExpandWideIconThinSharpDuotone,
  },
};

export const ExpandWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
