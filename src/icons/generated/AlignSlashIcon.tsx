import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlignSlashIconLight as AlignSlashIconLightClassic, AlignSlashIconRegular as AlignSlashIconRegularClassic, AlignSlashIconSolid as AlignSlashIconSolidClassic, AlignSlashIconThin as AlignSlashIconThinClassic } from "../static/classic/a.js";
import { AlignSlashIconDefault as AlignSlashIconDefaultDuotone, AlignSlashIconLight as AlignSlashIconLightDuotone, AlignSlashIconRegular as AlignSlashIconRegularDuotone, AlignSlashIconThin as AlignSlashIconThinDuotone } from "../static/duotone/a.js";
import { AlignSlashIconLight as AlignSlashIconLightSharp, AlignSlashIconRegular as AlignSlashIconRegularSharp, AlignSlashIconSolid as AlignSlashIconSolidSharp, AlignSlashIconThin as AlignSlashIconThinSharp } from "../static/sharp/a.js";
import { AlignSlashIconLight as AlignSlashIconLightSharpDuotone, AlignSlashIconRegular as AlignSlashIconRegularSharpDuotone, AlignSlashIconSolid as AlignSlashIconSolidSharpDuotone, AlignSlashIconThin as AlignSlashIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlignSlashIconLightClassic,
    "regular": AlignSlashIconRegularClassic,
    "solid": AlignSlashIconSolidClassic,
    "thin": AlignSlashIconThinClassic,
  },
  "duotone": {
    "default": AlignSlashIconDefaultDuotone,
    "light": AlignSlashIconLightDuotone,
    "regular": AlignSlashIconRegularDuotone,
    "thin": AlignSlashIconThinDuotone,
  },
  "sharp": {
    "light": AlignSlashIconLightSharp,
    "regular": AlignSlashIconRegularSharp,
    "solid": AlignSlashIconSolidSharp,
    "thin": AlignSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlignSlashIconLightSharpDuotone,
    "regular": AlignSlashIconRegularSharpDuotone,
    "solid": AlignSlashIconSolidSharpDuotone,
    "thin": AlignSlashIconThinSharpDuotone,
  },
};

export const AlignSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
