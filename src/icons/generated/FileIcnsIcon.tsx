import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileIcnsIconLight as FileIcnsIconLightClassic, FileIcnsIconRegular as FileIcnsIconRegularClassic, FileIcnsIconSolid as FileIcnsIconSolidClassic, FileIcnsIconThin as FileIcnsIconThinClassic } from "../static/classic/f.js";
import { FileIcnsIconDefault as FileIcnsIconDefaultDuotone, FileIcnsIconLight as FileIcnsIconLightDuotone, FileIcnsIconRegular as FileIcnsIconRegularDuotone, FileIcnsIconThin as FileIcnsIconThinDuotone } from "../static/duotone/f.js";
import { FileIcnsIconLight as FileIcnsIconLightSharp, FileIcnsIconRegular as FileIcnsIconRegularSharp, FileIcnsIconSolid as FileIcnsIconSolidSharp, FileIcnsIconThin as FileIcnsIconThinSharp } from "../static/sharp/f.js";
import { FileIcnsIconLight as FileIcnsIconLightSharpDuotone, FileIcnsIconRegular as FileIcnsIconRegularSharpDuotone, FileIcnsIconSolid as FileIcnsIconSolidSharpDuotone, FileIcnsIconThin as FileIcnsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileIcnsIconLightClassic,
    "regular": FileIcnsIconRegularClassic,
    "solid": FileIcnsIconSolidClassic,
    "thin": FileIcnsIconThinClassic,
  },
  "duotone": {
    "default": FileIcnsIconDefaultDuotone,
    "light": FileIcnsIconLightDuotone,
    "regular": FileIcnsIconRegularDuotone,
    "thin": FileIcnsIconThinDuotone,
  },
  "sharp": {
    "light": FileIcnsIconLightSharp,
    "regular": FileIcnsIconRegularSharp,
    "solid": FileIcnsIconSolidSharp,
    "thin": FileIcnsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileIcnsIconLightSharpDuotone,
    "regular": FileIcnsIconRegularSharpDuotone,
    "solid": FileIcnsIconSolidSharpDuotone,
    "thin": FileIcnsIconThinSharpDuotone,
  },
};

export const FileIcnsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
