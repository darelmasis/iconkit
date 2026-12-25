import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlignCenterIconLight as AlignCenterIconLightClassic, AlignCenterIconRegular as AlignCenterIconRegularClassic, AlignCenterIconSolid as AlignCenterIconSolidClassic, AlignCenterIconThin as AlignCenterIconThinClassic } from "../static/classic/a.js";
import { AlignCenterIconDefault as AlignCenterIconDefaultDuotone, AlignCenterIconLight as AlignCenterIconLightDuotone, AlignCenterIconRegular as AlignCenterIconRegularDuotone, AlignCenterIconThin as AlignCenterIconThinDuotone } from "../static/duotone/a.js";
import { AlignCenterIconLight as AlignCenterIconLightSharp, AlignCenterIconRegular as AlignCenterIconRegularSharp, AlignCenterIconSolid as AlignCenterIconSolidSharp, AlignCenterIconThin as AlignCenterIconThinSharp } from "../static/sharp/a.js";
import { AlignCenterIconLight as AlignCenterIconLightSharpDuotone, AlignCenterIconRegular as AlignCenterIconRegularSharpDuotone, AlignCenterIconSolid as AlignCenterIconSolidSharpDuotone, AlignCenterIconThin as AlignCenterIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlignCenterIconLightClassic,
    "regular": AlignCenterIconRegularClassic,
    "solid": AlignCenterIconSolidClassic,
    "thin": AlignCenterIconThinClassic,
  },
  "duotone": {
    "default": AlignCenterIconDefaultDuotone,
    "light": AlignCenterIconLightDuotone,
    "regular": AlignCenterIconRegularDuotone,
    "thin": AlignCenterIconThinDuotone,
  },
  "sharp": {
    "light": AlignCenterIconLightSharp,
    "regular": AlignCenterIconRegularSharp,
    "solid": AlignCenterIconSolidSharp,
    "thin": AlignCenterIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlignCenterIconLightSharpDuotone,
    "regular": AlignCenterIconRegularSharpDuotone,
    "solid": AlignCenterIconSolidSharpDuotone,
    "thin": AlignCenterIconThinSharpDuotone,
  },
};

export const AlignCenterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
