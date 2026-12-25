import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CabinetFilingIconLight as CabinetFilingIconLightClassic, CabinetFilingIconRegular as CabinetFilingIconRegularClassic, CabinetFilingIconSolid as CabinetFilingIconSolidClassic, CabinetFilingIconThin as CabinetFilingIconThinClassic } from "../static/classic/c.js";
import { CabinetFilingIconDefault as CabinetFilingIconDefaultDuotone, CabinetFilingIconLight as CabinetFilingIconLightDuotone, CabinetFilingIconRegular as CabinetFilingIconRegularDuotone, CabinetFilingIconThin as CabinetFilingIconThinDuotone } from "../static/duotone/c.js";
import { CabinetFilingIconLight as CabinetFilingIconLightSharp, CabinetFilingIconRegular as CabinetFilingIconRegularSharp, CabinetFilingIconSolid as CabinetFilingIconSolidSharp, CabinetFilingIconThin as CabinetFilingIconThinSharp } from "../static/sharp/c.js";
import { CabinetFilingIconLight as CabinetFilingIconLightSharpDuotone, CabinetFilingIconRegular as CabinetFilingIconRegularSharpDuotone, CabinetFilingIconSolid as CabinetFilingIconSolidSharpDuotone, CabinetFilingIconThin as CabinetFilingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CabinetFilingIconLightClassic,
    "regular": CabinetFilingIconRegularClassic,
    "solid": CabinetFilingIconSolidClassic,
    "thin": CabinetFilingIconThinClassic,
  },
  "duotone": {
    "default": CabinetFilingIconDefaultDuotone,
    "light": CabinetFilingIconLightDuotone,
    "regular": CabinetFilingIconRegularDuotone,
    "thin": CabinetFilingIconThinDuotone,
  },
  "sharp": {
    "light": CabinetFilingIconLightSharp,
    "regular": CabinetFilingIconRegularSharp,
    "solid": CabinetFilingIconSolidSharp,
    "thin": CabinetFilingIconThinSharp,
  },
  "sharp-duotone": {
    "light": CabinetFilingIconLightSharpDuotone,
    "regular": CabinetFilingIconRegularSharpDuotone,
    "solid": CabinetFilingIconSolidSharpDuotone,
    "thin": CabinetFilingIconThinSharpDuotone,
  },
};

export const CabinetFilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
