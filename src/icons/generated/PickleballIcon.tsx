import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PickleballIconLight as PickleballIconLightClassic, PickleballIconRegular as PickleballIconRegularClassic, PickleballIconSolid as PickleballIconSolidClassic, PickleballIconThin as PickleballIconThinClassic } from "../static/classic/p.js";
import { PickleballIconDefault as PickleballIconDefaultDuotone, PickleballIconLight as PickleballIconLightDuotone, PickleballIconRegular as PickleballIconRegularDuotone, PickleballIconThin as PickleballIconThinDuotone } from "../static/duotone/p.js";
import { PickleballIconLight as PickleballIconLightSharp, PickleballIconRegular as PickleballIconRegularSharp, PickleballIconSolid as PickleballIconSolidSharp, PickleballIconThin as PickleballIconThinSharp } from "../static/sharp/p.js";
import { PickleballIconLight as PickleballIconLightSharpDuotone, PickleballIconRegular as PickleballIconRegularSharpDuotone, PickleballIconSolid as PickleballIconSolidSharpDuotone, PickleballIconThin as PickleballIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PickleballIconLightClassic,
    "regular": PickleballIconRegularClassic,
    "solid": PickleballIconSolidClassic,
    "thin": PickleballIconThinClassic,
  },
  "duotone": {
    "default": PickleballIconDefaultDuotone,
    "light": PickleballIconLightDuotone,
    "regular": PickleballIconRegularDuotone,
    "thin": PickleballIconThinDuotone,
  },
  "sharp": {
    "light": PickleballIconLightSharp,
    "regular": PickleballIconRegularSharp,
    "solid": PickleballIconSolidSharp,
    "thin": PickleballIconThinSharp,
  },
  "sharp-duotone": {
    "light": PickleballIconLightSharpDuotone,
    "regular": PickleballIconRegularSharpDuotone,
    "solid": PickleballIconSolidSharpDuotone,
    "thin": PickleballIconThinSharpDuotone,
  },
};

export const PickleballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
