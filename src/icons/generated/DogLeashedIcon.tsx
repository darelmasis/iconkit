import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DogLeashedIconLight as DogLeashedIconLightClassic, DogLeashedIconRegular as DogLeashedIconRegularClassic, DogLeashedIconSolid as DogLeashedIconSolidClassic, DogLeashedIconThin as DogLeashedIconThinClassic } from "../static/classic/d.js";
import { DogLeashedIconDefault as DogLeashedIconDefaultDuotone, DogLeashedIconLight as DogLeashedIconLightDuotone, DogLeashedIconRegular as DogLeashedIconRegularDuotone, DogLeashedIconThin as DogLeashedIconThinDuotone } from "../static/duotone/d.js";
import { DogLeashedIconLight as DogLeashedIconLightSharp, DogLeashedIconRegular as DogLeashedIconRegularSharp, DogLeashedIconSolid as DogLeashedIconSolidSharp, DogLeashedIconThin as DogLeashedIconThinSharp } from "../static/sharp/d.js";
import { DogLeashedIconLight as DogLeashedIconLightSharpDuotone, DogLeashedIconRegular as DogLeashedIconRegularSharpDuotone, DogLeashedIconSolid as DogLeashedIconSolidSharpDuotone, DogLeashedIconThin as DogLeashedIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DogLeashedIconLightClassic,
    "regular": DogLeashedIconRegularClassic,
    "solid": DogLeashedIconSolidClassic,
    "thin": DogLeashedIconThinClassic,
  },
  "duotone": {
    "default": DogLeashedIconDefaultDuotone,
    "light": DogLeashedIconLightDuotone,
    "regular": DogLeashedIconRegularDuotone,
    "thin": DogLeashedIconThinDuotone,
  },
  "sharp": {
    "light": DogLeashedIconLightSharp,
    "regular": DogLeashedIconRegularSharp,
    "solid": DogLeashedIconSolidSharp,
    "thin": DogLeashedIconThinSharp,
  },
  "sharp-duotone": {
    "light": DogLeashedIconLightSharpDuotone,
    "regular": DogLeashedIconRegularSharpDuotone,
    "solid": DogLeashedIconSolidSharpDuotone,
    "thin": DogLeashedIconThinSharpDuotone,
  },
};

export const DogLeashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
