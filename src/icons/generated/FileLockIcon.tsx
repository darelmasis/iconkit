import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileLockIconLight as FileLockIconLightClassic, FileLockIconRegular as FileLockIconRegularClassic, FileLockIconSolid as FileLockIconSolidClassic, FileLockIconThin as FileLockIconThinClassic } from "../static/classic/f.js";
import { FileLockIconDefault as FileLockIconDefaultDuotone, FileLockIconLight as FileLockIconLightDuotone, FileLockIconRegular as FileLockIconRegularDuotone, FileLockIconThin as FileLockIconThinDuotone } from "../static/duotone/f.js";
import { FileLockIconLight as FileLockIconLightSharp, FileLockIconRegular as FileLockIconRegularSharp, FileLockIconSolid as FileLockIconSolidSharp, FileLockIconThin as FileLockIconThinSharp } from "../static/sharp/f.js";
import { FileLockIconLight as FileLockIconLightSharpDuotone, FileLockIconRegular as FileLockIconRegularSharpDuotone, FileLockIconSolid as FileLockIconSolidSharpDuotone, FileLockIconThin as FileLockIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileLockIconLightClassic,
    "regular": FileLockIconRegularClassic,
    "solid": FileLockIconSolidClassic,
    "thin": FileLockIconThinClassic,
  },
  "duotone": {
    "default": FileLockIconDefaultDuotone,
    "light": FileLockIconLightDuotone,
    "regular": FileLockIconRegularDuotone,
    "thin": FileLockIconThinDuotone,
  },
  "sharp": {
    "light": FileLockIconLightSharp,
    "regular": FileLockIconRegularSharp,
    "solid": FileLockIconSolidSharp,
    "thin": FileLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileLockIconLightSharpDuotone,
    "regular": FileLockIconRegularSharpDuotone,
    "solid": FileLockIconSolidSharpDuotone,
    "thin": FileLockIconThinSharpDuotone,
  },
};

export const FileLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
