import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudShowersHeavyIconLight as CloudShowersHeavyIconLightClassic, CloudShowersHeavyIconRegular as CloudShowersHeavyIconRegularClassic, CloudShowersHeavyIconSolid as CloudShowersHeavyIconSolidClassic, CloudShowersHeavyIconThin as CloudShowersHeavyIconThinClassic } from "../static/classic/c.js";
import { CloudShowersHeavyIconDefault as CloudShowersHeavyIconDefaultDuotone, CloudShowersHeavyIconLight as CloudShowersHeavyIconLightDuotone, CloudShowersHeavyIconRegular as CloudShowersHeavyIconRegularDuotone, CloudShowersHeavyIconThin as CloudShowersHeavyIconThinDuotone } from "../static/duotone/c.js";
import { CloudShowersHeavyIconLight as CloudShowersHeavyIconLightSharp, CloudShowersHeavyIconRegular as CloudShowersHeavyIconRegularSharp, CloudShowersHeavyIconSolid as CloudShowersHeavyIconSolidSharp, CloudShowersHeavyIconThin as CloudShowersHeavyIconThinSharp } from "../static/sharp/c.js";
import { CloudShowersHeavyIconLight as CloudShowersHeavyIconLightSharpDuotone, CloudShowersHeavyIconRegular as CloudShowersHeavyIconRegularSharpDuotone, CloudShowersHeavyIconSolid as CloudShowersHeavyIconSolidSharpDuotone, CloudShowersHeavyIconThin as CloudShowersHeavyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudShowersHeavyIconLightClassic,
    "regular": CloudShowersHeavyIconRegularClassic,
    "solid": CloudShowersHeavyIconSolidClassic,
    "thin": CloudShowersHeavyIconThinClassic,
  },
  "duotone": {
    "default": CloudShowersHeavyIconDefaultDuotone,
    "light": CloudShowersHeavyIconLightDuotone,
    "regular": CloudShowersHeavyIconRegularDuotone,
    "thin": CloudShowersHeavyIconThinDuotone,
  },
  "sharp": {
    "light": CloudShowersHeavyIconLightSharp,
    "regular": CloudShowersHeavyIconRegularSharp,
    "solid": CloudShowersHeavyIconSolidSharp,
    "thin": CloudShowersHeavyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudShowersHeavyIconLightSharpDuotone,
    "regular": CloudShowersHeavyIconRegularSharpDuotone,
    "solid": CloudShowersHeavyIconSolidSharpDuotone,
    "thin": CloudShowersHeavyIconThinSharpDuotone,
  },
};

export const CloudShowersHeavyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
