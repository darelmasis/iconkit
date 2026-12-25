import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonCloudIconLight as MoonCloudIconLightClassic, MoonCloudIconRegular as MoonCloudIconRegularClassic, MoonCloudIconSolid as MoonCloudIconSolidClassic, MoonCloudIconThin as MoonCloudIconThinClassic } from "../static/classic/m.js";
import { MoonCloudIconDefault as MoonCloudIconDefaultDuotone, MoonCloudIconLight as MoonCloudIconLightDuotone, MoonCloudIconRegular as MoonCloudIconRegularDuotone, MoonCloudIconThin as MoonCloudIconThinDuotone } from "../static/duotone/m.js";
import { MoonCloudIconLight as MoonCloudIconLightSharp, MoonCloudIconRegular as MoonCloudIconRegularSharp, MoonCloudIconSolid as MoonCloudIconSolidSharp, MoonCloudIconThin as MoonCloudIconThinSharp } from "../static/sharp/m.js";
import { MoonCloudIconLight as MoonCloudIconLightSharpDuotone, MoonCloudIconRegular as MoonCloudIconRegularSharpDuotone, MoonCloudIconSolid as MoonCloudIconSolidSharpDuotone, MoonCloudIconThin as MoonCloudIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonCloudIconLightClassic,
    "regular": MoonCloudIconRegularClassic,
    "solid": MoonCloudIconSolidClassic,
    "thin": MoonCloudIconThinClassic,
  },
  "duotone": {
    "default": MoonCloudIconDefaultDuotone,
    "light": MoonCloudIconLightDuotone,
    "regular": MoonCloudIconRegularDuotone,
    "thin": MoonCloudIconThinDuotone,
  },
  "sharp": {
    "light": MoonCloudIconLightSharp,
    "regular": MoonCloudIconRegularSharp,
    "solid": MoonCloudIconSolidSharp,
    "thin": MoonCloudIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonCloudIconLightSharpDuotone,
    "regular": MoonCloudIconRegularSharpDuotone,
    "solid": MoonCloudIconSolidSharpDuotone,
    "thin": MoonCloudIconThinSharpDuotone,
  },
};

export const MoonCloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
