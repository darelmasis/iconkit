import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellSchoolSlashIconLight as BellSchoolSlashIconLightClassic, BellSchoolSlashIconRegular as BellSchoolSlashIconRegularClassic, BellSchoolSlashIconSolid as BellSchoolSlashIconSolidClassic, BellSchoolSlashIconThin as BellSchoolSlashIconThinClassic } from "../static/classic/b.js";
import { BellSchoolSlashIconDefault as BellSchoolSlashIconDefaultDuotone, BellSchoolSlashIconLight as BellSchoolSlashIconLightDuotone, BellSchoolSlashIconRegular as BellSchoolSlashIconRegularDuotone, BellSchoolSlashIconThin as BellSchoolSlashIconThinDuotone } from "../static/duotone/b.js";
import { BellSchoolSlashIconLight as BellSchoolSlashIconLightSharp, BellSchoolSlashIconRegular as BellSchoolSlashIconRegularSharp, BellSchoolSlashIconSolid as BellSchoolSlashIconSolidSharp, BellSchoolSlashIconThin as BellSchoolSlashIconThinSharp } from "../static/sharp/b.js";
import { BellSchoolSlashIconLight as BellSchoolSlashIconLightSharpDuotone, BellSchoolSlashIconRegular as BellSchoolSlashIconRegularSharpDuotone, BellSchoolSlashIconSolid as BellSchoolSlashIconSolidSharpDuotone, BellSchoolSlashIconThin as BellSchoolSlashIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellSchoolSlashIconLightClassic,
    "regular": BellSchoolSlashIconRegularClassic,
    "solid": BellSchoolSlashIconSolidClassic,
    "thin": BellSchoolSlashIconThinClassic,
  },
  "duotone": {
    "default": BellSchoolSlashIconDefaultDuotone,
    "light": BellSchoolSlashIconLightDuotone,
    "regular": BellSchoolSlashIconRegularDuotone,
    "thin": BellSchoolSlashIconThinDuotone,
  },
  "sharp": {
    "light": BellSchoolSlashIconLightSharp,
    "regular": BellSchoolSlashIconRegularSharp,
    "solid": BellSchoolSlashIconSolidSharp,
    "thin": BellSchoolSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellSchoolSlashIconLightSharpDuotone,
    "regular": BellSchoolSlashIconRegularSharpDuotone,
    "solid": BellSchoolSlashIconSolidSharpDuotone,
    "thin": BellSchoolSlashIconThinSharpDuotone,
  },
};

export const BellSchoolSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
