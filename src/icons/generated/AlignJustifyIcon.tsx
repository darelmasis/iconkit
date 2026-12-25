import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlignJustifyIconLight as AlignJustifyIconLightClassic, AlignJustifyIconRegular as AlignJustifyIconRegularClassic, AlignJustifyIconSolid as AlignJustifyIconSolidClassic, AlignJustifyIconThin as AlignJustifyIconThinClassic } from "../static/classic/a.js";
import { AlignJustifyIconDefault as AlignJustifyIconDefaultDuotone, AlignJustifyIconLight as AlignJustifyIconLightDuotone, AlignJustifyIconRegular as AlignJustifyIconRegularDuotone, AlignJustifyIconThin as AlignJustifyIconThinDuotone } from "../static/duotone/a.js";
import { AlignJustifyIconLight as AlignJustifyIconLightSharp, AlignJustifyIconRegular as AlignJustifyIconRegularSharp, AlignJustifyIconSolid as AlignJustifyIconSolidSharp, AlignJustifyIconThin as AlignJustifyIconThinSharp } from "../static/sharp/a.js";
import { AlignJustifyIconLight as AlignJustifyIconLightSharpDuotone, AlignJustifyIconRegular as AlignJustifyIconRegularSharpDuotone, AlignJustifyIconSolid as AlignJustifyIconSolidSharpDuotone, AlignJustifyIconThin as AlignJustifyIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlignJustifyIconLightClassic,
    "regular": AlignJustifyIconRegularClassic,
    "solid": AlignJustifyIconSolidClassic,
    "thin": AlignJustifyIconThinClassic,
  },
  "duotone": {
    "default": AlignJustifyIconDefaultDuotone,
    "light": AlignJustifyIconLightDuotone,
    "regular": AlignJustifyIconRegularDuotone,
    "thin": AlignJustifyIconThinDuotone,
  },
  "sharp": {
    "light": AlignJustifyIconLightSharp,
    "regular": AlignJustifyIconRegularSharp,
    "solid": AlignJustifyIconSolidSharp,
    "thin": AlignJustifyIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlignJustifyIconLightSharpDuotone,
    "regular": AlignJustifyIconRegularSharpDuotone,
    "solid": AlignJustifyIconSolidSharpDuotone,
    "thin": AlignJustifyIconThinSharpDuotone,
  },
};

export const AlignJustifyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
