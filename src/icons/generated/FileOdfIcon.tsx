import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileOdfIconLight as FileOdfIconLightClassic, FileOdfIconRegular as FileOdfIconRegularClassic, FileOdfIconSolid as FileOdfIconSolidClassic, FileOdfIconThin as FileOdfIconThinClassic } from "../static/classic/f.js";
import { FileOdfIconDefault as FileOdfIconDefaultDuotone, FileOdfIconLight as FileOdfIconLightDuotone, FileOdfIconRegular as FileOdfIconRegularDuotone, FileOdfIconThin as FileOdfIconThinDuotone } from "../static/duotone/f.js";
import { FileOdfIconLight as FileOdfIconLightSharp, FileOdfIconRegular as FileOdfIconRegularSharp, FileOdfIconSolid as FileOdfIconSolidSharp, FileOdfIconThin as FileOdfIconThinSharp } from "../static/sharp/f.js";
import { FileOdfIconLight as FileOdfIconLightSharpDuotone, FileOdfIconRegular as FileOdfIconRegularSharpDuotone, FileOdfIconSolid as FileOdfIconSolidSharpDuotone, FileOdfIconThin as FileOdfIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileOdfIconLightClassic,
    "regular": FileOdfIconRegularClassic,
    "solid": FileOdfIconSolidClassic,
    "thin": FileOdfIconThinClassic,
  },
  "duotone": {
    "default": FileOdfIconDefaultDuotone,
    "light": FileOdfIconLightDuotone,
    "regular": FileOdfIconRegularDuotone,
    "thin": FileOdfIconThinDuotone,
  },
  "sharp": {
    "light": FileOdfIconLightSharp,
    "regular": FileOdfIconRegularSharp,
    "solid": FileOdfIconSolidSharp,
    "thin": FileOdfIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileOdfIconLightSharpDuotone,
    "regular": FileOdfIconRegularSharpDuotone,
    "solid": FileOdfIconSolidSharpDuotone,
    "thin": FileOdfIconThinSharpDuotone,
  },
};

export const FileOdfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
