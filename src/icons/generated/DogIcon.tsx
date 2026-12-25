import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DogIconLight as DogIconLightClassic, DogIconRegular as DogIconRegularClassic, DogIconSolid as DogIconSolidClassic, DogIconThin as DogIconThinClassic } from "../static/classic/d.js";
import { DogIconDefault as DogIconDefaultDuotone, DogIconLight as DogIconLightDuotone, DogIconRegular as DogIconRegularDuotone, DogIconThin as DogIconThinDuotone } from "../static/duotone/d.js";
import { DogIconLight as DogIconLightSharp, DogIconRegular as DogIconRegularSharp, DogIconSolid as DogIconSolidSharp, DogIconThin as DogIconThinSharp } from "../static/sharp/d.js";
import { DogIconLight as DogIconLightSharpDuotone, DogIconRegular as DogIconRegularSharpDuotone, DogIconSolid as DogIconSolidSharpDuotone, DogIconThin as DogIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DogIconLightClassic,
    "regular": DogIconRegularClassic,
    "solid": DogIconSolidClassic,
    "thin": DogIconThinClassic,
  },
  "duotone": {
    "default": DogIconDefaultDuotone,
    "light": DogIconLightDuotone,
    "regular": DogIconRegularDuotone,
    "thin": DogIconThinDuotone,
  },
  "sharp": {
    "light": DogIconLightSharp,
    "regular": DogIconRegularSharp,
    "solid": DogIconSolidSharp,
    "thin": DogIconThinSharp,
  },
  "sharp-duotone": {
    "light": DogIconLightSharpDuotone,
    "regular": DogIconRegularSharpDuotone,
    "solid": DogIconSolidSharpDuotone,
    "thin": DogIconThinSharpDuotone,
  },
};

export const DogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
