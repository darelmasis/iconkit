import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DeafIconLight as DeafIconLightClassic, DeafIconRegular as DeafIconRegularClassic, DeafIconSolid as DeafIconSolidClassic, DeafIconThin as DeafIconThinClassic } from "../static/classic/d.js";
import { DeafIconDefault as DeafIconDefaultDuotone, DeafIconLight as DeafIconLightDuotone, DeafIconRegular as DeafIconRegularDuotone, DeafIconThin as DeafIconThinDuotone } from "../static/duotone/d.js";
import { DeafIconLight as DeafIconLightSharp, DeafIconRegular as DeafIconRegularSharp, DeafIconSolid as DeafIconSolidSharp, DeafIconThin as DeafIconThinSharp } from "../static/sharp/d.js";
import { DeafIconLight as DeafIconLightSharpDuotone, DeafIconRegular as DeafIconRegularSharpDuotone, DeafIconSolid as DeafIconSolidSharpDuotone, DeafIconThin as DeafIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DeafIconLightClassic,
    "regular": DeafIconRegularClassic,
    "solid": DeafIconSolidClassic,
    "thin": DeafIconThinClassic,
  },
  "duotone": {
    "default": DeafIconDefaultDuotone,
    "light": DeafIconLightDuotone,
    "regular": DeafIconRegularDuotone,
    "thin": DeafIconThinDuotone,
  },
  "sharp": {
    "light": DeafIconLightSharp,
    "regular": DeafIconRegularSharp,
    "solid": DeafIconSolidSharp,
    "thin": DeafIconThinSharp,
  },
  "sharp-duotone": {
    "light": DeafIconLightSharpDuotone,
    "regular": DeafIconRegularSharpDuotone,
    "solid": DeafIconSolidSharpDuotone,
    "thin": DeafIconThinSharpDuotone,
  },
};

export const DeafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
