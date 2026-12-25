import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinarySlashIconLight as BinarySlashIconLightClassic, BinarySlashIconRegular as BinarySlashIconRegularClassic, BinarySlashIconSolid as BinarySlashIconSolidClassic, BinarySlashIconThin as BinarySlashIconThinClassic } from "../static/classic/b.js";
import { BinarySlashIconDefault as BinarySlashIconDefaultDuotone, BinarySlashIconLight as BinarySlashIconLightDuotone, BinarySlashIconRegular as BinarySlashIconRegularDuotone, BinarySlashIconThin as BinarySlashIconThinDuotone } from "../static/duotone/b.js";
import { BinarySlashIconLight as BinarySlashIconLightSharp, BinarySlashIconRegular as BinarySlashIconRegularSharp, BinarySlashIconSolid as BinarySlashIconSolidSharp, BinarySlashIconThin as BinarySlashIconThinSharp } from "../static/sharp/b.js";
import { BinarySlashIconLight as BinarySlashIconLightSharpDuotone, BinarySlashIconRegular as BinarySlashIconRegularSharpDuotone, BinarySlashIconSolid as BinarySlashIconSolidSharpDuotone, BinarySlashIconThin as BinarySlashIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinarySlashIconLightClassic,
    "regular": BinarySlashIconRegularClassic,
    "solid": BinarySlashIconSolidClassic,
    "thin": BinarySlashIconThinClassic,
  },
  "duotone": {
    "default": BinarySlashIconDefaultDuotone,
    "light": BinarySlashIconLightDuotone,
    "regular": BinarySlashIconRegularDuotone,
    "thin": BinarySlashIconThinDuotone,
  },
  "sharp": {
    "light": BinarySlashIconLightSharp,
    "regular": BinarySlashIconRegularSharp,
    "solid": BinarySlashIconSolidSharp,
    "thin": BinarySlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinarySlashIconLightSharpDuotone,
    "regular": BinarySlashIconRegularSharpDuotone,
    "solid": BinarySlashIconSolidSharpDuotone,
    "thin": BinarySlashIconThinSharpDuotone,
  },
};

export const BinarySlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
