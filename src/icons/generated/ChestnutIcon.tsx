import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChestnutIconLight as ChestnutIconLightClassic, ChestnutIconRegular as ChestnutIconRegularClassic, ChestnutIconSolid as ChestnutIconSolidClassic, ChestnutIconThin as ChestnutIconThinClassic } from "../static/classic/c.js";
import { ChestnutIconDefault as ChestnutIconDefaultDuotone, ChestnutIconLight as ChestnutIconLightDuotone, ChestnutIconRegular as ChestnutIconRegularDuotone, ChestnutIconThin as ChestnutIconThinDuotone } from "../static/duotone/c.js";
import { ChestnutIconLight as ChestnutIconLightSharp, ChestnutIconRegular as ChestnutIconRegularSharp, ChestnutIconSolid as ChestnutIconSolidSharp, ChestnutIconThin as ChestnutIconThinSharp } from "../static/sharp/c.js";
import { ChestnutIconLight as ChestnutIconLightSharpDuotone, ChestnutIconRegular as ChestnutIconRegularSharpDuotone, ChestnutIconSolid as ChestnutIconSolidSharpDuotone, ChestnutIconThin as ChestnutIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChestnutIconLightClassic,
    "regular": ChestnutIconRegularClassic,
    "solid": ChestnutIconSolidClassic,
    "thin": ChestnutIconThinClassic,
  },
  "duotone": {
    "default": ChestnutIconDefaultDuotone,
    "light": ChestnutIconLightDuotone,
    "regular": ChestnutIconRegularDuotone,
    "thin": ChestnutIconThinDuotone,
  },
  "sharp": {
    "light": ChestnutIconLightSharp,
    "regular": ChestnutIconRegularSharp,
    "solid": ChestnutIconSolidSharp,
    "thin": ChestnutIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChestnutIconLightSharpDuotone,
    "regular": ChestnutIconRegularSharpDuotone,
    "solid": ChestnutIconSolidSharpDuotone,
    "thin": ChestnutIconThinSharpDuotone,
  },
};

export const ChestnutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
