import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderClosedIconLight as FolderClosedIconLightClassic, FolderClosedIconRegular as FolderClosedIconRegularClassic, FolderClosedIconSolid as FolderClosedIconSolidClassic, FolderClosedIconThin as FolderClosedIconThinClassic } from "../static/classic/f.js";
import { FolderClosedIconDefault as FolderClosedIconDefaultDuotone, FolderClosedIconLight as FolderClosedIconLightDuotone, FolderClosedIconRegular as FolderClosedIconRegularDuotone, FolderClosedIconThin as FolderClosedIconThinDuotone } from "../static/duotone/f.js";
import { FolderClosedIconLight as FolderClosedIconLightSharp, FolderClosedIconRegular as FolderClosedIconRegularSharp, FolderClosedIconSolid as FolderClosedIconSolidSharp, FolderClosedIconThin as FolderClosedIconThinSharp } from "../static/sharp/f.js";
import { FolderClosedIconLight as FolderClosedIconLightSharpDuotone, FolderClosedIconRegular as FolderClosedIconRegularSharpDuotone, FolderClosedIconSolid as FolderClosedIconSolidSharpDuotone, FolderClosedIconThin as FolderClosedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderClosedIconLightClassic,
    "regular": FolderClosedIconRegularClassic,
    "solid": FolderClosedIconSolidClassic,
    "thin": FolderClosedIconThinClassic,
  },
  "duotone": {
    "default": FolderClosedIconDefaultDuotone,
    "light": FolderClosedIconLightDuotone,
    "regular": FolderClosedIconRegularDuotone,
    "thin": FolderClosedIconThinDuotone,
  },
  "sharp": {
    "light": FolderClosedIconLightSharp,
    "regular": FolderClosedIconRegularSharp,
    "solid": FolderClosedIconSolidSharp,
    "thin": FolderClosedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderClosedIconLightSharpDuotone,
    "regular": FolderClosedIconRegularSharpDuotone,
    "solid": FolderClosedIconSolidSharpDuotone,
    "thin": FolderClosedIconThinSharpDuotone,
  },
};

export const FolderClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
