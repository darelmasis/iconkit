import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FireExtinguisherIconLight as FireExtinguisherIconLightClassic, FireExtinguisherIconRegular as FireExtinguisherIconRegularClassic, FireExtinguisherIconSolid as FireExtinguisherIconSolidClassic, FireExtinguisherIconThin as FireExtinguisherIconThinClassic } from "../static/classic/f.js";
import { FireExtinguisherIconDefault as FireExtinguisherIconDefaultDuotone, FireExtinguisherIconLight as FireExtinguisherIconLightDuotone, FireExtinguisherIconRegular as FireExtinguisherIconRegularDuotone, FireExtinguisherIconThin as FireExtinguisherIconThinDuotone } from "../static/duotone/f.js";
import { FireExtinguisherIconLight as FireExtinguisherIconLightSharp, FireExtinguisherIconRegular as FireExtinguisherIconRegularSharp, FireExtinguisherIconSolid as FireExtinguisherIconSolidSharp, FireExtinguisherIconThin as FireExtinguisherIconThinSharp } from "../static/sharp/f.js";
import { FireExtinguisherIconLight as FireExtinguisherIconLightSharpDuotone, FireExtinguisherIconRegular as FireExtinguisherIconRegularSharpDuotone, FireExtinguisherIconSolid as FireExtinguisherIconSolidSharpDuotone, FireExtinguisherIconThin as FireExtinguisherIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FireExtinguisherIconLightClassic,
    "regular": FireExtinguisherIconRegularClassic,
    "solid": FireExtinguisherIconSolidClassic,
    "thin": FireExtinguisherIconThinClassic,
  },
  "duotone": {
    "default": FireExtinguisherIconDefaultDuotone,
    "light": FireExtinguisherIconLightDuotone,
    "regular": FireExtinguisherIconRegularDuotone,
    "thin": FireExtinguisherIconThinDuotone,
  },
  "sharp": {
    "light": FireExtinguisherIconLightSharp,
    "regular": FireExtinguisherIconRegularSharp,
    "solid": FireExtinguisherIconSolidSharp,
    "thin": FireExtinguisherIconThinSharp,
  },
  "sharp-duotone": {
    "light": FireExtinguisherIconLightSharpDuotone,
    "regular": FireExtinguisherIconRegularSharpDuotone,
    "solid": FireExtinguisherIconSolidSharpDuotone,
    "thin": FireExtinguisherIconThinSharpDuotone,
  },
};

export const FireExtinguisherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
